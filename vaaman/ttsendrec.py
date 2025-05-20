#working
import serial
import threading
import time

# UART configuration
UART_PORT = '/dev/ttyPERI0'  # Replace with your UART device
BAUDRATE = 1500000
TIMEOUT = 20  # Timeout in seconds

def receive_data(uart, stop_event):
    """Function to handle receiving data"""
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
                    print("Start of packet detected.")
                elif byte == b'}':  # End of packet
                    if in_packet:
                        buffer.extend(byte)
                        in_packet = False
                        packet = buffer.decode('utf-8', errors='ignore')
                        print(f"Received packet: {packet}")
                        print(f"Packet length: {len(packet)} bytes")
                        buffer.clear()
                elif in_packet:
                    buffer.extend(byte)
        except serial.SerialException as e:
            print(f"Receive error: {e}")
            break

def send_data(uart, stop_event):
    """Function to handle sending data"""
    message = "{chutiya: abey}\n"
    
    while not stop_event.is_set():
        try:
            uart.write(message.encode('utf-8'))
            uart.flush()
            print(f"Sent: {message}")
            time.sleep(2)  # Send every 1 second
        except serial.SerialException as e:
            print(f"Send error: {e}")
            break

def main():
    try:
        # Initialize UART
        uart = serial.Serial(
            port=UART_PORT,
            baudrate=BAUDRATE,
            bytesize=serial.EIGHTBITS,
            parity=serial.PARITY_NONE,
            stopbits=serial.STOPBITS_ONE,
            timeout=TIMEOUT
        )
        print(f"UART initialized on {UART_PORT}")

        # Create an event to signal threads to stop
        stop_event = threading.Event()

        # Create and start threads
        receive_thread = threading.Thread(
            target=receive_data,
            args=(uart, stop_event),
            daemon=True
        )
        send_thread = threading.Thread(
            target=send_data,
            args=(uart, stop_event),
            daemon=True
        )

        receive_thread.start()
        send_thread.start()

        # Keep main thread alive until interrupted
        try:
            while True:
                time.sleep(0.1)  # Prevent CPU hogging
        except KeyboardInterrupt:
            print("Stopping program...")
            stop_event.set()  # Signal threads to stop

        # Wait for threads to finish
        receive_thread.join(timeout=1)
        send_thread.join(timeout=1)

    except serial.SerialException as e:
        print(f"Error opening or configuring UART: {e}")
    except Exception as e:
        print(f"Unexpected error: {e}")
    finally:
        if 'uart' in locals() and uart.is_open:
            uart.close()
            print("UART device closed.")

if __name__ == "__main__":
    main()