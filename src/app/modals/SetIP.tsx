import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DataContext from "@/lib/context";
import { DialogClose } from "@radix-ui/react-dialog";
import { useState, useContext } from "react";

const SetIP = () => {
  const { appSetting, setAppSetting } = useContext(DataContext);
  const [newIP, setNewIP] = useState(appSetting.podIP);
  
  return (
    <div className=" space-y-4">
      
      <Input
        type="url"
        className="my-2"
        placeholder="XXX.XX.XX.xx"
        defaultValue={newIP}
        onChange={(e) => {
          setNewIP(e.target.value);
        }}
      />
      <div className="flex justify-end gap-2">
        <DialogClose>
          <Button
            onClick={() => {
              setAppSetting((prev) => ({ ...prev, podIP: newIP }));
              console.log(appSetting);
            }}
            
          >
            Confirm
          </Button>
        </DialogClose>
      </div>
    </div>
  );
};

export default SetIP;