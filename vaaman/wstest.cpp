#include <websocketpp/config/asio_no_tls.hpp>
#include <websocketpp/server.hpp>
#include <set>
#include <memory>
#include <mutex>
#include <thread>
#include <chrono>
#include <iostream>
#include <boost/asio.hpp>
#include <boost/date_time/posix_time/posix_time.hpp>

using websocketpp::connection_hdl;
using Server = websocketpp::server<websocketpp::config::asio>;
using ConnectionPtr = Server::connection_ptr;

// Set to store active connections
std::set<connection_hdl, std::owner_less<connection_hdl>> connected_clients;
std::mutex clients_mutex; // Protect access to connected_clients

// Get current time as string (HH:MM:SS)
std::string get_current_time() {
    auto now = boost::posix_time::second_clock::local_time();
    return boost::posix_time::to_simple_string(now.time_of_day()).substr(0, 8);
}

void on_open(Server& server, connection_hdl hdl) {
    std::lock_guard<std::mutex> lock(clients_mutex);
    connected_clients.insert(hdl);
    std::cout << "Client connected. Total clients: " << connected_clients.size() << std::endl;
}

void on_close(Server& server, connection_hdl hdl) {
    std::lock_guard<std::mutex> lock(clients_mutex);
    connected_clients.erase(hdl);
    std::cout << "Client disconnected. Total clients: " << connected_clients.size() << std::endl;
}

void on_message(Server& server, connection_hdl hdl, Server::message_ptr msg) {
    std::string message = msg->get_payload();
    std::cout << "Received from client: " << message << std::endl;

    // Prepare response
    std::string response = "Server time: " + get_current_time();

    // Send response to all clients except sender
    std::lock_guard<std::mutex> lock(clients_mutex);
    for (const auto& client : connected_clients) {
        if (client.lock() != hdl.lock()) { // Compare handles
            try {
                server.send(client, response, websocketpp::frame::opcode::text);
            } catch (const websocketpp::exception& e) {
                std::cerr << "Error sending message: " << e.what() << std::endl;
            }
        }
    }
}

void send_periodic_messages(Server& server, std::shared_ptr<boost::asio::steady_timer> timer) {
    std::lock_guard<std::mutex> lock(clients_mutex);
    if (!connected_clients.empty()) {
        std::string message = "Server periodic message: " + get_current_time();
        for (const auto& client : connected_clients) {
            try {
                server.send(client, message, websocketpp::frame::opcode::text);
            } catch (const websocketpp::exception& e) {
                std::cerr << "Error sending periodic message: " << e.what() << std::endl;
            }
        }
    }

    // Schedule next periodic message
    timer->expires_after(std::chrono::seconds(1));
    timer->async_wait([&server, timer](const boost::system::error_code& ec) {
        if (!ec) {
            send_periodic_messages(server, timer);
        } else {
            std::cerr << "Timer error: " << ec.message() << std::endl;
        }
    });
}

int main() {
    try {
        // Initialize WebSocket server
        Server server;
        server.set_reuse_addr(true); // Allow port reuse
        server.clear_access_channels(websocketpp::log::alevel::all); // Reduce logging

        // Set up handlers
        server.set_open_handler([&server](connection_hdl hdl) { on_open(server, hdl); });
        server.set_close_handler([&server](connection_hdl hdl) { on_close(server, hdl); });
        server.set_message_handler([&server](connection_hdl hdl, Server::message_ptr msg) {
            on_message(server, hdl, msg);
        });

        // Initialize Asio
        server.init_asio();

        // Start listening
        server.listen("0.0.0.0", "8456");
        server.start_accept();
        std::cout << "WebSocket server starting on ws://localhost:8456" << std::endl;

        // Set up periodic message timer
        auto io_context = server.get_io_service();
        auto timer = std::make_shared<boost::asio::steady_timer>(*io_context);
        timer->expires_after(std::chrono::seconds(1));
        timer->async_wait([&server, timer](const boost::system::error_code& ec) {
            if (!ec) {
                send_periodic_messages(server, timer);
            } else {
                std::cerr << "Timer error: " << ec.message() << std::endl;
            }
        });

        // Run server
        server.run();

    } catch (const websocketpp::exception& e) {
        std::cerr << "WebSocket error: " << e.what() << std::endl;
        return 1;
    } catch (const std::exception& e) {
        std::cerr << "Error: " << e.what() << std::endl;
        return 1;
    }

    return 0;
}