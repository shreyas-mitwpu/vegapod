import { useEffect } from "react";
import { toast } from "sonner";

const KeyBoardCapture = () => {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "l") {
        e.preventDefault();
        toast.error("Emergency Braking Cleared");
      }
      if (e.key === "Escape") {
        e.preventDefault();
        toast.error("Emergency Brake Applied");
        localStorage.setItem("emergencyBrake", "1");
      }
      if (e.ctrlKey && e.key === "e") {
        e.preventDefault();
        toast.error("Emergency Braking Cleared");
        localStorage.setItem("emergencyBrake", "0");
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress); // Cleanup on unmount
    };
  }, []);

  return null; // Nothing is rendered
};

export default KeyBoardCapture;
