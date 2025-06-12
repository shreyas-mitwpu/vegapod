import asyncio
import websockets
import random

SEND_INTERVAL = 0.1
connected_clients = set()

async def receive_messages(websocket):
    try:
        async for message in websocket:
            print(f"Message received from client {websocket.remote_address}: {message}")
    except websockets.exceptions.ConnectionClosed:
        print(f"Connection closed while receiving from {websocket.remote_address}")

async def handler(websocket):
    print("Client connected:", websocket.remote_address)
    connected_clients.add(websocket)

    # Start background task to receive messages from client
    receive_task = asyncio.create_task(receive_messages(websocket))

    try:
        while True:
            # Cooling
            random_values = [str(random.randint(50, 80)) for _ in range(20)]
            fixed_values = ['1'] * 7
            all_values = random_values + fixed_values
            cool_message = f"C+${':'.join(all_values)}@"
            #print("Cool:", cool_message)
            #Braking
            r = random.randint(0, 8)
            brak_message = f"B+${r}:7:5:8:1:0:0:0:0:1:1:1:1@"
            await websocket.send(brak_message)
            await websocket.send(cool_message)
            #print("Message sent:", MESSAGE)
            await asyncio.sleep(SEND_INTERVAL)
    except websockets.exceptions.ConnectionClosed:
        print("Client disconnected:", websocket.remote_address)
    finally:
        connected_clients.remove(websocket)
        receive_task.cancel()

async def main():
    async with websockets.serve(handler, "localhost", 8765):
        print("WebSocket server started on ws://localhost:8765")
        await asyncio.Future()  # Run forever

if __name__ == "__main__":
    asyncio.run(main())
