import { useState, useEffect, useContext } from "react";
import axios from "axios";
import DataContext from "@/lib/context";
import { toast } from "sonner";

const ConnectionCheck = () => {
  const [isDBConnected, setIsDBConnected] = useState(false); // Tracks connection status
  const { isConnected, latency } = useContext(DataContext);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await axios.get("http://localhost:3000/connCheck", { timeout: 1000 });
        if (response.data && response.data[0]?.check) {
          setIsDBConnected(true);
          // toast.success("Database connection restored");
        } else {
          setIsDBConnected(false);
          toast.error("Database connection failed");
        }
      } catch (error) {
        setIsDBConnected(false);
        if (axios.isAxiosError(error) && error.code === "ECONNABORTED") {
          toast.error("Connection timeout. Please check your network.");
        } else {
          toast.error("Connection Refused by DB. Error connecting to server");
        }
        clearInterval(intervalId);
      }
    };

    const intervalId = setInterval(checkConnection, 1000); // 1-second interval

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, []);

  return (
    <p className="text-xs pl-4">
      DB: <span className="pr-2">{isDBConnected ? "🟢" : "🔴"}</span>
      WS: <span>{isConnected ? "🟢" : "🔴"}</span>
      <span className="ml-2 text-muted-foreground">Latency: {latency} ms</span>
    </p>
  );
};

export default ConnectionCheck;