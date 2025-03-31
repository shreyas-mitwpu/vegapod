import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import clsx from "clsx";

/*************  ✨ Codeium Command ⭐  *************/
/**
 * A component that displays a colored circle with an icon and a tooltip
 * with the given name. The color and animation of the circle are determined
 * by the status.
 *
 * @param {{ name: string, status: string, icon: React.ReactNode }} props
 * @returns {React.ReactElement}
 */
const Indicator = ({ name, status, icon }: {
  name: string;
  status: string;
  icon: React.ReactNode;
}): React.ReactElement => {
  const bgColor = {
    warning: "bg-orange-500",
    error: "bg-red-500",
    default: "bg-muted",
  }[status];

  const shadowEffect = clsx(
    status === "warning" && "shadow-orange-500/20 animate-pulse duration-1000",
    status === "error" && "shadow-red-500/20 animate-pulse duration-500"
  );

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={clsx(
            "p-3 rounded-lg shadow-lg",
            bgColor,
            shadowEffect
          )}
          role="status"
          aria-label={`${name} (${status})`}
        >
          {icon}
        </div>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="px-3 py-2 bg-gray-900 text-white text-sm rounded-md">
        {name} <span className="capitalize">({status})</span>
      </TooltipContent>
    </Tooltip>
  );
};

export default Indicator;
