import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
} from "@/components/ui/sheet";
import CLI from "../../../app/cli/CLI";

const SheetProvider = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Check if the currently focused element is an input, textarea, or contenteditable
      const activeElement = document.activeElement;
      const isInputFocused =
        activeElement &&
        (activeElement.tagName === "INPUT" ||
          activeElement.tagName === "TEXTAREA" ||
          activeElement.isContentEditable);

      if (!isInputFocused && (event.key === "T" || event.key === "t")) {
        setIsOpen((prev) => !prev); // Toggle the state using the functional updater
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  return (
    <Sheet open={isOpen}>
      <SheetContent >
        <SheetHeader>
          <SheetDescription className="mb-2">
            Press <span className="bg-muted p-1 rounded px-2">T</span> or{" "}
            <span className="bg-muted p-1 rounded px-2">t</span> to toggle
            Terminal
          </SheetDescription>
        </SheetHeader>
        <div className="overflow-y-auto h-[90vh]">
        <CLI />
        </div>
        
      </SheetContent>
    </Sheet>
  );
};

export default SheetProvider;
