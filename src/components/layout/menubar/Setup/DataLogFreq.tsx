import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DataContext from "@/lib/context";
import { DialogClose } from "@radix-ui/react-dialog";
import { useState, useContext } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { MenubarItem } from "@/components/ui/menubar";

const DataLogFreq = () => {
  const { appSetting, setAppSetting } = useContext(DataContext);
  const [newfreq, setNewFreq] = useState(appSetting.dataLogFreq);

  return (
    <Dialog>
      <DialogTrigger className='w-full hover:bg-muted rounded'>
        <MenubarItem className='pointer-events-none'>
        Data Log Frequency
        </MenubarItem>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Data Log Frequency</DialogTitle>
        <div className=" space-y-4">

          <Input
            type="number"
            className="my-2"
            placeholder="Above 10 milliseconds"
            defaultValue={newfreq}
            onChange={(e) => {
                setNewFreq(Number(e.target.value));
            }}
          />
          <div className="flex justify-end gap-2">
            <DialogClose>
              <Button
                onClick={() => {
                  setAppSetting((prev) => ({ ...prev, dataLogFreq: newfreq }));
                //   console.log(appSetting);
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

export default DataLogFreq;


