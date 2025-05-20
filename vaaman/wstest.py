#working
import asyncio
import websockets
import time

# List to keep track of connected clients
connected_clients = set()

async def handler(websocket):
    connected_clients.add(websocket)
    try:
        while True:
            # Receive message from client
            message = await websocket.recv()
            print(f"Received from client: {message}")
            
            # Send message to all clients except sender
            response = f"Server time: {time.strftime('%H:%M:%S')}"
            tasks = [asyncio.create_task(client.send(response)) 
                    for client in connected_clients 
                    if client != websocket]
            if tasks:
                await asyncio.gather(*tasks)
                
    except websockets.ConnectionClosed:
        connected_clients.remove(websocket)
        print("Client disconnected")

async def send_periodic_messages():
    while True:
        if connected_clients:
            message = f"Server periodic message: {time.strftime('%H:%M:%S')}"
            tasks = [asyncio.create_task(client.send(message)) 
                    for client in connected_clients]
            if tasks:
                await asyncio.gather(*tasks)
        await asyncio.sleep(1)

async def main():
    server = await websockets.serve(
        handler,
        "0.0.0.0",
        8456
    )
    print("WebSocket server starting on ws://localhost:8456")
    await send_periodic_messages()

if __name__ == "__main__":
    asyncio.run(main())