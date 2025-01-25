import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DataContext from "@/lib/context";
import { DialogClose } from "@radix-ui/react-dialog";
import { useState, useContext } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { MenubarItem } from "@/components/ui/menubar";

const SetIP = () => {
  const { appSetting, setAppSetting } = useContext(DataContext);
  const [newIP, setNewIP] = useState(appSetting.podIP);

  return (
    <Dialog>
      <DialogTrigger className='w-full hover:bg-muted rounded'>
        <MenubarItem className='pointer-events-none'>
          IP Setting
        </MenubarItem>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>IP Setting</DialogTitle>
        <DialogDescription>bh</DialogDescription>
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
                  // console.log(appSetting);
                }}

              >
                Confirm
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SetIP;


