import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import useJSONServer from "@/hooks/useJsonServer"
import { format } from "date-fns"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table"


export function RunConfig() {
    const [activeRun, setActiveRun] = useState({ name: '', id: '' });
    const { getAllRuns, addRun } = useJSONServer();
    const [allRuns, setAllRuns] = useState([]);
    const [newRun, setNewRun] = useState({ name: '', id: '' });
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
                <Button variant="secondary" className="items-center">Run Configuration  </Button>
            </DialogTrigger>
            <DialogContent className="">

                <DialogHeader>
                    <DialogTitle>Run Configuration</DialogTitle>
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
                <div className="max-h-[300px] overflow-y-auto w-full">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead className="">Run Title</TableHead>
                                <TableHead>Run Id</TableHead>
                                <TableHead className="text-right">Created at</TableHead>
                                {/* <TableHead>Action</TableHead> */}
                            </TableRow>
                        </TableHeader>
                        <TableBody className="">
                            {
                                allRuns.map((run: any, index: number) => (
                                    <TableRow key={run.id} className={activeRun?.id === run.id ? 'bg-muted cursor-pointer' : 'cursor-pointer'}
                                        onClick={() => {
                                            localStorage.setItem('runId', run.id);
                                            localStorage.setItem('runName', run.name);
                                            setActiveRun(run);
                                        }}
                                    >
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>{run.name}</TableCell>
                                        <TableCell>{run.id}</TableCell>
                                        <TableCell className="text-right">{format(new Date(run.createdAt), 'PPp')}</TableCell>
                                        {/* <TableCell>
                                        <RunActionMenu runId={run.id}/>
                                    </TableCell> */}
                                    </TableRow>
                                ))
                            }
                        </TableBody>
                    </Table>
                </div>
            </DialogContent>
        </Dialog>
    )
}
