import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
} from "@/components/ui/sheet";
import CLI from '../../../app/cli/CLI'
const SheetProvider = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
    //   console.log(`Key pressed: ${event.key}`);
      if (event.key === "T" || event.key === "t") {
        setIsOpen((prev) => !prev); // Toggle the state using the functional updater
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []); // Effect still runs only once when the component mounts

  return (
    <Sheet open={isOpen}>
      <SheetContent >
        <SheetHeader>
          {/* <SheetTitle>Are you absolutely sure?</SheetTitle> */}
          <SheetDescription className='mb-2'>
            Press <span className="bg-muted p-1 rounded px-2">T</span> or <span className="bg-muted p-1 rounded px-2">t</span> to toggle Terminal
          </SheetDescription>
        </SheetHeader>
        <CLI/>
      </SheetContent>
    </Sheet>
  );
};

export default SheetProvider;
