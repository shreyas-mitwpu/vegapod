#Working
import asyncio
import websockets
import serial
import threading
import time

# UART configuration
UART_PORT = '/dev/ttyPERI0'  # Replace with your UART device
BAUDRATE = 1500000
TIMEOUT = 20  # Timeout in seconds

# Set to keep track of WebSocket clients
connected_clients = set()

# Global UART object and stop event
uart = None
stop_event = threading.Event()

async def uart_to_websocket():
    """Forward UART received data to WebSocket clients"""
    global uart
    buffer = bytearray()
    in_packet = False
    
    while not stop_event.is_set():
        try:
            byte = uart.read(1)
            if byte:
                if byte == b'{':  # Start of packet
                    buffer.clear()
                    buffer.extend(byte)
                    in_packet = True
                    print("UART: Start of packet detected")
                elif byte == b'}':  # End of packet
                    if in_packet:
                        buffer.extend(byte)
                        in_packet = False
                        packet = buffer.decode('utf-8', errors='ignore')
                        print(f"UART received: {packet}")
                        # Forward to all WebSocket clients
                        if connected_clients:
                            tasks = [asyncio.create_task(client.send(packet)) 
                                    for client in connected_clients]
                            if tasks:
                                await asyncio.gather(*tasks)
                        buffer.clear()
                elif in_packet:
                    buffer.extend(byte)
        except serial.SerialException as e:
            print(f"UART receive error: {e}")
            break
        except Exception as e:
            print(f"UART processing error: {e}")
        await asyncio.sleep(0.001)  # Yield control to event loop

def send_to_uart(data):
    """Send data to UART"""
    global uart
    try:
        uart.write(data.encode('utf-8'))
        uart.flush()
        print(f"Sent to UART: {data}")
    except serial.SerialException as e:
        print(f"UART send error: {e}")

async def websocket_handler(websocket):
    """Handle WebSocket connections"""
    connected_clients.add(websocket)
    try:
        while True:
            # Receive message from WebSocket client
            message = await websocket.recv()
            print(f"WebSocket received: {message}")
            # Forward to UART
            send_to_uart(message)
    except websockets.ConnectionClosed:
        connected_clients.remove(websocket)
        print("WebSocket client disconnected")
    except Exception as e:
        print(f"WebSocket error: {e}")

async def main():
    global uart
    
    # Initialize UART
    try:
        uart = serial.Serial(
            port=UART_PORT,
            baudrate=BAUDRATE,
            bytesize=serial.EIGHTBITS,
            parity=serial.PARITY_NONE,
            stopbits=serial.STOPBITS_ONE,
            timeout=TIMEOUT
        )
        print(f"UART initialized on {UART_PORT}")
    except serial.SerialException as e:
        print(f"Error opening UART: {e}")
        return

    # Start WebSocket server
    server = await websockets.serve(
        websocket_handler,
        "0.0.0.0",
        8456
    )
    print("WebSocket server started on ws://localhost:8456")

    # Start UART to WebSocket forwarding in asyncio
    uart_task = asyncio.create_task(uart_to_websocket())

    try:
        # Keep running until interrupted
        await asyncio.Future()  # Runs forever until cancelled
    except asyncio.CancelledError:
        print("Shutting down...")
        stop_event.set()
        uart_task.cancel()
        if uart and uart.is_open:
            uart.close()
            print("UART device closed")
        server.close()
        await server.wait_closed()

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("Program stopped by user")
    except Exception as e:
        print(f"Main error: {e}")