import { useState, useCallback, useContext } from "react";
import DataContext from "./context";
import useTerminal from "@/hooks/useTerminal";
import useJSONServer from "@/hooks/useJsonServer";
import { braking_parser, cooling_parser } from "./handler";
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
    
    setRawBraking,
    setCurrBraking,
    setRawCooling,
    setCurrCooling,

    setIsConnected,
    ws,
    setWs,
    appSetting,
    setLatency,
    dlPaused,
    instancePaused
  } = useContext(DataContext);

  const [isPaused, setIsPaused] = useState(false);
  const [transmitInterval, setTransmitInterval] =
    useState<NodeJS.Timeout | null>(null);

  const { addRawData } = useJSONServer("http://localhost:3000");

  // Connect to the WebSocket server
  const connect =
    useCallback(
      () => {
        console.log("Connecting to WebSocket server...");
        printLine("Connecting to WebSocket server...");

        if (ws) return;

        const newWs = new WebSocket(`ws://${appSetting.podIP}`);
        setWs(newWs);
        newWs.onopen = () => {
          console.log("WebSocket connection opened");
          printLine("WebSocket connection opened");
          setIsConnected(true);

          // Start transmitting data every second (or your desired frequency)
           var previousData: string | null = null; // Store the previous value for comparison

          const interval = setInterval(() => {
            const currentData = localStorage.getItem("controlData");
            // Send data only if it's different from the previous value
            if (currentData !== previousData) {
              const parsedCurr = JSON.parse(currentData || "{}");
              newWs.send(`B+#${parsedCurr.break}&`);
              previousData = currentData;
            }
          }, 100);

          // setInterval(() => {
          //   if (newWs.readyState !== 1) return;

          //   const ltTime = { tt: Date.now().toString(), type: "latency" };
          //   newWs.send(JSON.stringify(ltTime));
          // }, 1000);

          setTransmitInterval(interval);
        };
        newWs.onmessage = (event: any) => {
          if (!isPaused) {
            try {

              if (isPaused) return;
              if (event.data[0] === 'A') {
                console.log('A w');
              } else if (event.data[0] === 'B') {
                const parsed = braking_parser(event.data);
                setCurrBraking(parsed);
                setRawBraking((prevData) => [...prevData, {
                  ...parsed,
                  Braking: isBreakApplied() ? 0.1 : null 
                }]);
              } else if (event.data[0] === 'C') {
                const parsed = cooling_parser(event.data);
                setCurrCooling(parsed);
                setRawCooling((prevData) => [...prevData, {
                  ...parsed,
                  Braking: isBreakApplied() ? 0.1 : null 
                }]);
                // console.log(parsed);
              }
              // if (data.type === "latency-response") {
              //   const currentTime = Number(Date.now().toString());
              //   const latency = currentTime - Number(data.tt);
              //   setLatency(latency/2);
              // } else if (data.type === "data") {
              //   data.tt = Date.now().toString();
              //   data.runId = localStorage.getItem("runId");
              //   // data.relativeTT: i;
              //   // i++
              //   if (isBreakApplied()) {
              //     data.Breaking = 0.1;
              //   }
              //   if (isLIMPowered()) {
              //     data.LIM_Powered = 0.1;
              //   }
              //   if (isLevitationPowered()) {
              //     data.Levi_Powered = 0.1;
              //   }
              //   // console.log(isPaused);
              //   if (!isPaused) {
              //     setCurrentData(data);
              //     setRawData((prevData) => [...prevData, data]);
              //   }
              //   if (!dlPaused) {
              //     addRawData(data);
              //   }
              // }
            } catch (error) {
            console.error("Error parsing WebSocket data:", error);
            printLine("Error parsing WebSocket data");
          }
        }
      };

  newWs.onclose = (e: any) => {
    console.log("WebSocket connection closed", e);
    printLine("WebSocket connection closed...");
    setIsConnected(false);

    if (transmitInterval) {
      clearInterval(transmitInterval);
      setTransmitInterval(null);
      setLatency(0);
    }
  };

  newWs.onerror = (error: any) => {
    console.error("WebSocket error:", error);
    printLine("WebSocket error:", "error");
    setLatency(0);
  };
}
  , [ws, isPaused, dlPaused, instancePaused]);

// Disconnect from the WebSocket server
const disconnect = useCallback(() => {
  console.log("WebSocket connection closed");
  setWs(null);
  ws.close();
  setIsConnected(false);
  setLatency(0);
  printLine("WebSocket connection closed");
}, [ws]);

// Send JSON data to the WebSocket server
const sendData = useCallback(
  (data: Record<string, any>) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(data));
    } else {
      console.error("WebSocket is not open. Cannot send data.");
      printLine("WebSocket is not open. Cannot send data.", "error");
    }
  },
  [ws]
);

// Toggle the data reception pause state
const togglePause =
  // useCallback(
  () => {
    setIsPaused((prev) => !prev);
  }
// , [isPaused]);

return { connect, disconnect, sendData, togglePause, isPaused };
};

export default useWebSocket;

function isBreakApplied() {
  const LSDATA = JSON.parse(
    localStorage.getItem("controlData") || "{'break': 0}"
  );
  return LSDATA.break === 1 ? true : false;
}

function isLIMPowered() {
  const LSDATA = JSON.parse(localStorage.getItem("controlData") || "{'lim': 0}");
  return LSDATA.lim === 1 ? true : false;
}


function isLevitationPowered() {
  const LSDATA = JSON.parse(localStorage.getItem("controlData") || "{'levitation': 0}");
  return LSDATA.levitation === 1 ? true : false;
}