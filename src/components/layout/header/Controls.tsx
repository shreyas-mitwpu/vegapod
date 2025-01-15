import { Button } from "@/components/ui/button";
// import DataContext from "@/lib/context";
import useWebSocket from "@/lib/useWebsocket3";
// import { useContext } from "react";
import { toast } from "sonner";
// import useControls from "@/hooks/useControls";
const Controls = () => {
  const { connect, disconnect } = useWebSocket();
  // const { isConnected } = useContext(DataContext);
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
        toast("Event has been created", {
          description: "Sunday, December 03, 2023 at 9:00 AM",
          action: {
            label: "Undo",
            onClick: () => console.log("Undo"),
          },
        })
      }}>Emergency Stop</Button>


      {/* <div className="inline-flex -space-x-px rounded-lg shadow-sm shadow-black/5 rtl:space-x-reverse">

        <Button
          className="rounded-none shadow-none first:rounded-s-lg last:rounded-e-lg focus-visible:z-10"
          variant=""
          aria-label="Flip Horizontal"
          onClick={() => localStorage.setItem('controlData', "1")}
        >
          Apply Break
        </Button>
        <Button
          className="rounded-none shadow-none first:rounded-s-lg last:rounded-e-lg focus-visible:z-10"
          variant=""
          aria-label="Flip Vertical"
          onClick={() => localStorage.setItem('controlData', "0")}
        >
          Release Break
        </Button>
      </div> */}
    </div>
  )
}

export default Controls