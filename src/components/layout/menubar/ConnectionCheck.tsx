import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import DataContext from "@/lib/context";

const ConnectionCheck = () => {
  const [isDBConnected, setIsDBConnected] = useState(false); // Tracks connection status
  const [message, setMessage] = useState("Checking connection..."); // User-friendly message
  const { isConnected } = useContext(DataContext);
  useEffect(() => {
    const intervalId = setInterval(async () => {
      try {
        const response = await axios.get("http://localhost:3000/connCheck");
        if (response.data && response.data[0]?.check) {
          setIsDBConnected(true);
          setMessage("Connection is OK.");
        } else {
          setIsDBConnected(false);
          setMessage("Connection is NOT OK.");
        }
      } catch (error) {
        setIsDBConnected(false);
        setMessage("Connection is NOT OK. (Error connecting to server)");
      }
    }, 1000); // 1-second interval

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, []);

  return (


    <p className="text-xs pl-4">DB:<span className="pr-2">{isDBConnected ? "🟢" : "🔴"} </span> WS: <span>{isConnected ? "🟢" : "🔴"} </span></p>

  );
};

export default ConnectionCheck;
