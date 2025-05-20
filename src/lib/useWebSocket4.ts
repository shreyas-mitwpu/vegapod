import { useState, useCallback, useContext, useRef } from "react";
import DataContext from "./context";
import useTerminal from "@/hooks/useTerminal";
// import useJSONServer from "@/hooks/useJsonServer";

interface UseWebSocketReturn {
  connect: () => void;
  disconnect: () => void;
  sendData: (data: Record<string, any>) => void;
  togglePause: () => void;
  isPaused: boolean;
}

const useWebSocket = (): UseWebSocketReturn => {
  const { printLine } = useTerminal();
  const {
    setRawData,
    setCurrentData,
    setIsConnected,
    ws,
    setWs,
    appSetting,
    setLatency,
    dlPaused,
    instancePaused,
  } = useContext(DataContext);

  const [isPaused, setIsPaused] = useState(false);
  const [transmitInterval, setTransmitInterval] = useState<NodeJS.Timeout | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const batchUpdate = useRef<Record<string, any>[]>([]);
  const batchTimeout = useRef<NodeJS.Timeout | null>(null);
  const reconnectTimeout = useRef<NodeJS.Timeout | null>(null);
  const controlData = useRef(JSON.parse(localStorage.getItem("controlData") || "{}"));

  // const { addRawData } = useJSONServer("http://localhost:3000");

  const connect = useCallback(() => {
    if (wsRef.current) return;

    console.log("Connecting to WebSocket server...");
    printLine("Connecting to WebSocket server...");

    const newWs = new WebSocket(`ws://${appSetting.podIP}`);
    wsRef.current = newWs;
    setWs(newWs);

    newWs.onopen = () => {
      console.log("WebSocket connection opened");
      printLine("WebSocket connection opened");
      setIsConnected(true);

      const interval = setInterval(() => {
        const currentData = localStorage.getItem("controlData");
        if (currentData !== controlData.current) {
          newWs.send(currentData || "{}");
          controlData.current = currentData;
          console.log("Sending data:", currentData);
        }
      }, 100);

      setInterval(() => {
        if (newWs.readyState !== 1) return;
        const ltTime = { tt: Date.now().toString(), type: "latency" };
        newWs.send(JSON.stringify(ltTime));
      }, 1000);

      setTransmitInterval(interval);
    };

    newWs.onmessage = (event: MessageEvent) => {
      console.log("WebSocket message:", event.data);
      if (!isPaused) {
        try {
          const data: WebSocketData = JSON.parse(event.data.replace(/'/g, '"'));

          if (data.type === "latency-response") {
            const currentTime = Number(Date.now().toString());
            const latency = currentTime - Number(data.tt);
            setLatency(latency / 2);
          } else if (data.type === "data") {
            data.tt = Date.now().toString();
            data.runId = localStorage.getItem("runId");

            if (isBreakApplied()) data.Breaking = 0.1;
            if (isLIMPowered()) data.LIM_Powered = 0.1;
            if (isLevitationPowered()) data.Levi_Powered = 0.1;

            batchUpdate.current.push(data);

            if (!batchTimeout.current) {
              batchTimeout.current = setTimeout(() => {
                setCurrentData(batchUpdate.current[batchUpdate.current.length - 1]);
                setRawData((prevData) => [...prevData, ...batchUpdate.current]);
                batchUpdate.current = [];
                batchTimeout.current = null;
              }, 500);
            }
          }
        } catch (error) {
          console.error("Error parsing WebSocket data:", error);
          printLine("Error parsing WebSocket data");
        }
      }
    };

    newWs.onclose = (e: CloseEvent) => {
      console.log("WebSocket connection closed", e);
      printLine("WebSocket connection closed...");
      setIsConnected(false);

      if (transmitInterval) {
        clearInterval(transmitInterval);
        setTransmitInterval(null);
        setLatency(0);
      }
    };

    newWs.onerror = (error: Event) => {
      console.error("WebSocket error:", error);
      printLine("WebSocket error:", "error");
      setLatency(0);

      if (!reconnectTimeout.current) {
        reconnectTimeout.current = setTimeout(() => {
          connect();
          reconnectTimeout.current = null;
        }, 5000);
      }
    };
  }, [ws, isPaused, dlPaused, instancePaused]);

  const disconnect = useCallback(() => {
    console.log("WebSocket connection closed");
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setWs(null);
    setIsConnected(false);
    setLatency(0);

    if (transmitInterval) {
      clearInterval(transmitInterval);
      setTransmitInterval(null);
    }

    printLine("WebSocket connection closed");
  }, [ws, transmitInterval]);

  const sendData = useCallback(
    (data: Record<string, any>) => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify(data));
      } else {
        console.error("WebSocket is not open. Cannot send data.");
        printLine("WebSocket is not open. Cannot send data.", "error");
      }
    },
    [ws]
  );

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  const isBreakApplied = () => controlData.current.break === 1;
  const isLIMPowered = () => controlData.current.lim === 1;
  const isLevitationPowered = () => controlData.current.levitation === 1;

  return { connect, disconnect, sendData, togglePause, isPaused };
};

export default useWebSocket;


interface WebSocketData {
  type: string; // Type of the WebSocket message (e.g., "data", "latency-response")
  tt?: string; // Timestamp for latency calculation
  runId?: string; // Run ID from localStorage
  Breaking?: number; // Optional field for break status
  LIM_Powered?: number; // Optional field for LIM power status
  Levi_Powered?: number; // Optional field for levitation power status
  id?: number; // Optional field for unique ID
  timestamp?: string; // Optional field for timestamp
  BMS_Voltage?: string; // Optional field for BMS voltage
  Break_Pressure?: string; // Optional field for break pressure
  Curr_Cont?: string; // Optional field for current control
  BMS_Temp_1?: number; // Optional field for BMS temperature 1
  BMS_Temp_2?: number; // Optional field for BMS temperature 2
  BMS_Temp_3?: number; // Optional field for BMS temperature 3
  BMS_Temp_4?: number; // Optional field for BMS temperature 4
  BMS_Temp_5?: number; // Optional field for BMS temperature 5
  BMS_Temp_6?: number; // Optional field for BMS temperature 6
  BMS_Temp_7?: number; // Optional field for BMS temperature 7
  BMS_Temp_8?: number; // Optional field for BMS temperature 8
  LIM_Gap_1?: number; // Optional field for LIM gap 1
  LIM_Gap_2?: number; // Optional field for LIM gap 2
  LIM_Gap_3?: number; // Optional field for LIM gap 3
  LIM_Gap_4?: number; // Optional field for LIM gap 4
  LIM_Gap_5?: number; // Optional field for LIM gap 5
  LIM_Gap_6?: number; // Optional field for LIM gap 6
  LIM_Gap_7?: number; // Optional field for LIM gap 7
  LIM_Gap_8?: number; // Optional field for LIM gap 8
  status?: string; // Optional field for status (e.g., "active", "inactive")
}