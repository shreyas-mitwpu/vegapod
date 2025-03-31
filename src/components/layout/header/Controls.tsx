import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
// import DataContext from "@/lib/context";
import useWebSocket from "@/lib/useWebsocket3";
import { PauseIcon, PlayIcon } from "lucide-react";
// import { useContext } from "react";
// import { toast } from "sonner";
// import useControls from "@/hooks/useControls";
const Controls = () => {
  const { connect, disconnect } = useWebSocket();
  // const { instancePaused, setInstancePaused } = useContext(DataContext);
  const {isPaused, togglePause} = useWebSocket();
  return (
    <div className="flex gap-2 items-center ml-auto">
      <div className="flex-row">
        <p className="text-xs text-muted-foreground">Connection with pod: </p>
        <div className=" -space-x-px rounded-lg shadow-sm shadow-black/5 rtl:space-x-reverse">
          <Button
            className="rounded-none shadow-none first:rounded-s-lg last:rounded-e-lg focus-visible:z-10"
            variant="outline"
            // size="icon"
            aria-label="Flip Horizontal"
            onClick={() => connect()}
          >
            Connect
          </Button>
          <Button
            className="rounded-none shadow-none first:rounded-s-lg last:rounded-e-lg focus-visible:z-10"
            variant="outline"
            // size="icon"
            aria-label="Flip Vertical"
            onClick={() => disconnect()}
          >
            Disconnect
          </Button>
        </div>
      </div>
      <Tooltip >
        <TooltipTrigger asChild>
          <Button variant='ghost' size='icon' className="border" onClick={() => togglePause()}>
            { 
              isPaused ? (
                <PlayIcon fill="green" stroke="green"/>
              ) : (
                <PauseIcon  className="text-foreground"/>
              )
            }
          </Button>

        </TooltipTrigger>
        <TooltipContent side="bottom">
          {
            isPaused ? (
              "Unpause Instance"
            ) : (
              "Pause Instance"
            )
          }
        </TooltipContent>
      </Tooltip>

      {/* <span className="relative flex h-6 w-6 mx-4 my-auto">
        {
          isConnected && (
            <>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-6 w-6 bg-green-500"></span>
            </>
          )
        }

      </span> */}
      <Button className="" variant='destructive' onClick={() => {
        localStorage.setItem("emergencyBrake", "1");
      }}>Emergency Stop</Button>



    </div>
  )
}

export default Controls