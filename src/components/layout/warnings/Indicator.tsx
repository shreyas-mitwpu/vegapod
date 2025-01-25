import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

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
    const bgColor = status === 'warning' ? 'yellow-500' : (status === 'error' ? 'red-500' : 'muted');
    return (
        <Tooltip >
            <TooltipTrigger asChild>
                <div className='relative'>
                    <div
                        className={`bg-${bgColor}  p-3 rounded-lg shadow-lg  ${status === 'warning' ? 'shadow-yellow-500/20 animate-pulse' : (status === 'error' ? 'shadow-red-500/20 animate-pulse' : '')} `}
                    >
                        {icon}
                    </div>
                    {/* <div className={`absolute w-full h-full top-0 bg-red-300`}></div> */}
                </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
                {name}
            </TooltipContent>
        </Tooltip>
    )
}

export default Indicator