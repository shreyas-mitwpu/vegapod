import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import useJSONServer from "@/hooks/useJsonServer"
import { format } from "date-fns"
import { useEffect, useState } from "react"

export function RunConfig() {
    const [activeRun, setActiveRun] = useState({ name: '', id: '' });
    const { getAllRuns, addRun } = useJSONServer();
    const [allRuns, setAllRuns] = useState([]);
    const [newRun, setNewRun] = useState({
        name: '',
        id: ''
    });
    useEffect(() => {
        const fetchRuns = async () => {
            const response = await getAllRuns();
            setAllRuns(response);
            if (localStorage.getItem('runId')) {
                const runId = localStorage.getItem('runId');
                const run = response.find((run: any) => run.id === runId);
                setActiveRun(run);
            }
        }
        fetchRuns();

    }, [])
    const handelNewRun = async (e: any) => {
        e.preventDefault();

        const response = await addRun({
            name: newRun.name,
            createdAt: new Date(),
        });
        setActiveRun(response);
        localStorage.setItem('runId', response.id);
        localStorage.setItem('runName', response.name);
        const response2 = await getAllRuns();
        setAllRuns(response2);
    }
    //   const { getRunById } = useJsonServer();

    //   const fetchRun = useCallback(async () => {
    //     const run = await getRunById(1);
    //     setRun(run);
    //   }, [getRunById]);

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="secondary" className="items-center">Run Config  </Button>
            </DialogTrigger>
            <DialogContent className="">

                <DialogHeader>
                    <DialogTitle>Run Config</DialogTitle>
                    <DialogDescription>
                        Configure run profile, the current data will be logged according to the selected run.
                    </DialogDescription>
                </DialogHeader>
                <form>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">Name</Label>
                            <Input id="name" required className="col-span-3" onChange={(e) => setNewRun({ ...newRun, name: e.target.value })} />
                        </div>
                    </div>
                    <div className="w-full flex items-end">
                        <Button type="submit" className="w-fit ml-auto" onClick={handelNewRun}>Create New Run</Button>

                    </div>
                </form>
                <DialogFooter>
                </DialogFooter>
                <Separator />
                <div>
                    <span className="font-semibold text-lg">Runs</span>
                    <p className="text-sm">Current Run: {activeRun?.name}</p>
                </div>
                <div className="flex flex-col cursor-pointer">
                    {allRuns.map((run: any, index) => (
                        <div key={index} className={`flex gap-2 items-center w-full hover:bg-muted/40 p-2 rounded ${activeRun.id === run.id ? 'bg-muted/40' : ''
                            }`}
                            onClick={() => {
                                setActiveRun(run);
                                localStorage.setItem('runId', run.id);
                                localStorage.setItem('runName', run.name);
                            }}>
                            <span className="w-10">{index + 1}</span>
                            <span className="flex-grow">{run.name}</span>
                            <span className="text-foreground/80 mr-4">{run.id}</span>
                            <span className="text-foreground/80">
                                {format(new Date(run.createdAt), 'dd-MM-yy hh:mm')}</span>
                        </div>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    )
}
