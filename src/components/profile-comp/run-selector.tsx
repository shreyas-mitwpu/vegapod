import * as React from "react"

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";

export function RunSelector({ onSelect, defaultValue }: { onSelect: (runId: string) => void, defaultValue: string }) {
    const [allRuns, setAllRuns] = React.useState([]);
    React.useEffect(() => {
        async function fetchRuns() {
            const response = await fetch(`http://localhost:3000/runs`); // Replace with your API endpoint
            const data = await response.json();
            setAllRuns(data);
        }
        fetchRuns();
    }, [])
    return (
        <Select onValueChange={onSelect} defaultValue={defaultValue} >
            <SelectTrigger className="w-fit ">
                <SelectValue placeholder="Select a run"  />
            </SelectTrigger>
            <SelectContent position="popper" side="left">
                <SelectGroup>
                    <SelectLabel>Select a run</SelectLabel>
                    {
                        allRuns.map((run: any) => (
                            <SelectItem key={run.id} value={run.id} className="justify-between">
                                <div className="flex justify-between items-center w-full gap-16">
                                    <div>
                                        <p>{run.name}</p>
                                        <span className="text-xs text-muted-foreground">{format(run.createdAt, "yyyy-MM-dd HH:mm:ss")}</span>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{run.id}</span>
                                </div>
                            </SelectItem>
                        ))
                    }
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
