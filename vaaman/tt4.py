import serial

# UART configuration
UART_PORT = '/dev/ttyPERI0'  # Replace with your UART device
BAUDRATE = 1500000
TIMEOUT = 20  # Non-blocking read with a timeout of 0.1 seconds

def main():
    try:
        # Open the UART device
        uart = serial.Serial(
            port=UART_PORT,
            baudrate=BAUDRATE,
            bytesize=serial.EIGHTBITS,
            parity=serial.PARITY_NONE,
            stopbits=serial.STOPBITS_ONE,
            timeout=TIMEOUT
        )
        print(f"UART initialized on {UART_PORT}. Waiting for data...")

        buffer = bytearray()  # Buffer to store received bytes
        in_packet = False     # Flag to indicate if we are inside a packet

        while True:
            # Read 1 byte from UART
            byte = uart.read(1)
            if byte:
                if byte == b'$':  # Start of packet
                    buffer.clear()  # Clear the buffer
                    buffer.extend(byte)  # Add the start byte
                    in_packet = True
                    print("Start of packet detected.")
                elif byte == b'@':  # End of packet
                    if in_packet:
                        buffer.extend(byte)  # Add the end byte
                        in_packet = False
                        # Process the complete packet
                        packet = buffer.decode('utf-8', errors='ignore')
                        print(f"Received packet: {packet}")
                        print(f"Packet length: {len(packet)} bytes")
                        buffer.clear()  # Clear the buffer for the next packet
                elif in_packet:
                    buffer.extend(byte)  # Add the byte to the buffer

    except serial.SerialException as e:
        print(f"Error opening or configuring UART: {e}")
    except KeyboardInterrupt:
        print("Exiting...")
    finally:
        if 'uart' in locals() and uart.is_open:
            uart.close()
            print("UART device closed.")

if __name__ == "__main__":
    main()