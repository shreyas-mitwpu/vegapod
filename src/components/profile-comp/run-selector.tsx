import * as React from "react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger } from "@/components/ui/select";
import { format } from "date-fns";

interface Run {
  id: string;
  name: string;
  createdAt: string;
}

interface RunSelectorProps {
  onSelect: (runId: string) => void;
  defaultValue: string;
}

export function RunSelector({ onSelect, defaultValue }: RunSelectorProps) {
  const [allRuns, setAllRuns] = React.useState<Run[]>([]);
  const [selectedRun, setSelectedRun] = React.useState<Run | null>(null);

  React.useEffect(() => {
    const fetchRuns = async () => {
      try {
        const response = await fetch("http://localhost:3000/runs"); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error("Failed to fetch runs");
        }
        const data: Run[] = await response.json();
        setAllRuns(data);

        // Find and set the default run
        const defaultRun = data.find((run) => run.id === defaultValue);
        setSelectedRun(defaultRun || null);
      } catch (error) {
        console.error("Error fetching runs:", error);
      }
    };

    fetchRuns();
  }, [defaultValue]);

  const handleSelectChange = (runId: string) => {
    const selected = allRuns.find((run) => run.id === runId) || null;
    setSelectedRun(selected);
    onSelect(runId);
  };

  return (
    <Select onValueChange={handleSelectChange} defaultValue={defaultValue}>
      <SelectTrigger className="w-fit border-none pl-0">
        <div className="text-xl font-bold flex mr-2">
          {selectedRun?.name || "Loading..."}
        </div>
      </SelectTrigger>
      <SelectContent position="popper" side="bottom">
        <SelectGroup>
          <SelectLabel>Select a run</SelectLabel>
          {allRuns.map((run) => (
            <SelectItem key={run.id} value={run.id} className="justify-between">
              <div className="flex justify-between items-center w-full gap-16">
                <div>
                  <p>{run.name}</p>
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(run.createdAt), "yyyy-MM-dd HH:mm:ss")}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">{run.id}</span>
              </div>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
