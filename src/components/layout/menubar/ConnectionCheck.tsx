import { useState, useEffect, useContext } from "react";
import axios from "axios";
import DataContext from "@/lib/context";
import { toast } from "sonner";

const ConnectionCheck = () => {
  const [isDBConnected, setIsDBConnected] = useState(false); // Tracks connection status
  // const [message, setMessage] = useState("Checking connection..."); // User-friendly message
  const { isConnected, latency } = useContext(DataContext);
  useEffect(() => {
    const intervalId = setInterval(async () => {
      try {
        const response = await axios.get("http://localhost:3000/connCheck", { timeout: 1000, });
        if (response.data && response.data[0]?.check) {
          setIsDBConnected(true);
          // setMessage("Connection is OK.");
        } else {
          setIsDBConnected(false);
          // setMessage("Connection is NOT OK.");
        }
      } catch (error) {
        setIsDBConnected(false);
        // Get out of the interval
        clearInterval(intervalId);
        toast.error("Connection Refused by DB. Error connecting to server")
        // setMessage("Connection is NOT OK. (Error connecting to server)");
      }
    }, 1000); // 1-second interval

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, []);

  return (


    <p className="text-xs pl-4">DB:<span className="pr-2">{isDBConnected ? "🟢" : "🔴"} </span> WS: <span>{isConnected ? "🟢" : "🔴"} </span> <span className="ml-2 text-muted-foreground">Latency: {latency} ms</span> </p>

  );
};

export default ConnectionCheck;
