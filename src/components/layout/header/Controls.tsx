import { Button } from "@/components/ui/button"
import DataContext from "@/lib/context";
import useWebSocket from "@/lib/useWebsocket3";
import { useContext } from "react";
// import useControls from "@/hooks/useControls";
const Controls = () => {
  const { connect, disconnect } = useWebSocket();
  const { isConnected } = useContext(DataContext);
  return (
    <div className="flex gap-2">
      <Button onClick={connect}>
        Connect
      </Button>
      <Button onClick={disconnect}>
        Disconnect
      </Button>

      <span className="relative flex h-6 w-6 mx-4 my-auto">
        {
          isConnected && (
            <>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-6 w-6 bg-green-500"></span>
            </>
          )
        }

      </span>

      <Button onClick={() => localStorage.setItem('controlData', "1")}>
        Engage
      </Button>
      <Button onClick={() => localStorage.setItem('controlData', "0")}>
        Dis-engage
      </Button>
    </div>
  )
}

export default Controls