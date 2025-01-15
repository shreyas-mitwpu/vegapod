import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"
import { Button } from '@/components/ui/button'

const RunActionMenu = () => {
    return (
        <DropdownMenu >
            <DropdownMenuTrigger>
                <Button variant={"ghost"} size={"icon"} >
                    <MoreHorizontal />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right">
                <DropdownMenuItem className="hover:bg-muted ">Delete Run</DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-destructive text-red-500 hover:text-white">Wipe all run data</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default RunActionMenu