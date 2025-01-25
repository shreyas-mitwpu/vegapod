import * as React from "react"

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
} from "@/components/ui/select";
import { format } from "date-fns";

export function RunSelector({ onSelect, defaultValue }: { onSelect: (runId: string) => void, defaultValue: string }) {
    const [allRuns, setAllRuns] = React.useState([]);
    const [selectedRun, setSelectedRun] = React.useState({
        id: defaultValue,
        name: "Loading...",
    });



    React.useEffect(() => {
        async function fetchRuns() {
            const response = await fetch(`http://localhost:3000/runs`); // Replace with your API endpoint
            const data = await response.json();
            setAllRuns(data);
            console.log(data);
            setSelectedRun(data.find((run: any) => run.id === defaultValue));
        }
        fetchRuns();
    }, [])

    return (
        <Select onValueChange={(e) => {
            setSelectedRun(allRuns.find((run: any) => run.id === e) || {name: "Loading...", id: ""});
            onSelect(e);
        }} defaultValue={defaultValue}  >
            <SelectTrigger className="w-fit border-none pl-0">
                <div className="text-xl font-bold flex mr-2"> {selectedRun.name?? "Loading..."} </div>
            </SelectTrigger>
            <SelectContent position="popper" side="bottom" >
                <SelectGroup>
                    <SelectLabel>Select a run</SelectLabel>
                    {
                        allRuns.map((run: any) => (
                            <SelectItem key={run.id} value={run.id}
                                className="justify-between"
                            >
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
