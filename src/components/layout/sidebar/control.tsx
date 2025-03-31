import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import DataContext from '@/lib/context'
import { useContext} from 'react'

const SidebarControl = () => {
    const { setPodContData, podContData } = useContext(DataContext);

    const handleApplyBreak = () => {
        const prevLS = JSON.parse(localStorage.getItem('controlData') || "{}");
        const newLS = { ...prevLS, "break": 1 };
        localStorage.setItem('controlData', JSON.stringify(newLS));
        setPodContData((prev: any) => ({ ...prev, breaking: 1 }))
    }
    const handleReleaseBreak = () => {
        const prevLS = JSON.parse(localStorage.getItem('controlData') || "{}");
        const newLS = { ...prevLS, "break": 0 };
        localStorage.setItem('controlData', JSON.stringify(newLS));
        setPodContData((prev: any) => ({ ...prev, breaking: 0 }))

    }
    const handleLIMPower = () => {
        const prevLS = JSON.parse(localStorage.getItem('controlData') || "{}");
        const newLS = { ...prevLS, "lim": 1 };
        localStorage.setItem('controlData', JSON.stringify(newLS));
        setPodContData((prev: any) => ({ ...prev, lim: 1 }))

    }
    const handleLIMShut = () => {
        const prevLS = JSON.parse(localStorage.getItem('controlData') || "{}");
        const newLS = { ...prevLS, "lim": 0 };
        localStorage.setItem('controlData', JSON.stringify(newLS));
        setPodContData((prev: any) => ({ ...prev, lim: 0 }))
    }
    const handleLeviPower = () => {
        const prevLS = JSON.parse(localStorage.getItem('controlData') || "{}");
        const newLS = { ...prevLS, "levitation": 1 };
        localStorage.setItem('controlData', JSON.stringify(newLS));
        setPodContData((prev: any) => ({ ...prev, levitation: 1 }))
    }
    const handleLeviShut = () => {
        const prevLS = JSON.parse(localStorage.getItem('controlData') || "{}");
        const newLS = { ...prevLS, "levitation": 0 };
        localStorage.setItem('controlData', JSON.stringify(newLS));
        setPodContData((prev: any) => ({ ...prev, levitation: 0 }))
    }
    const handleCoolingPower = () => {
        const prevLS = JSON.parse(localStorage.getItem('controlData') || "{}");
        const newLS = { ...prevLS, "cooling": 1 };
        localStorage.setItem('controlData', JSON.stringify(newLS));
        setPodContData((prev: any) => ({ ...prev, cooling: 1 }))

    }
    const handleCoolingShut = () => {
        const prevLS = JSON.parse(localStorage.getItem('controlData') || "{}");
        const newLS = { ...prevLS, "cooling": 0 };
        localStorage.setItem('controlData', JSON.stringify(newLS));
        setPodContData((prev: any) => ({ ...prev, cooling: 0 }))
    }
    return (
        <div className='p-2 space-y-3'>
            <Separator />
            <div>
                <div className="flex gap-2">
                    <Button
                        className="w-1/2"
                        variant='warning'
                        aria-label="Flip Horizontal"
                        onClick={handleApplyBreak}
                    >
                        Apply Break
                    </Button>
                    <Button
                        className="w-1/2"
                        aria-label="Flip Vertical"
                        onClick={handleReleaseBreak}
                        variant='secondary'
                    >
                        Release Break
                    </Button>
                </div>
                <div className="flex items-center justify-between space-x-2 my-2 mt-4">
                    <Label htmlFor="airplane-mode">Breaking Analysis</Label>
                    <Switch id="airplane-mode" checked={podContData.breakAnalysis} onCheckedChange={(e) => setPodContData((prev: any) => ({ ...prev, breakAnalysis: e }))} />
                </div>
            </div>
            <Separator />
            <div className="flex gap-2">

                <Button
                    className="w-1/2 bg-green-600 hover:bg-green-700"
                    aria-label="Flip Horizontal"
                    variant='secondary'
                    onClick={handleLIMPower}
                >
                    Power LIM
                </Button>
                <Button
                    className="w-1/2"
                    aria-label="Flip Vertical"
                    onClick={handleLIMShut}
                    variant='secondary'
                >
                    Stop LIM
                </Button>
            </div>
            <div className="flex items-center justify-between space-x-2 my-2 mt-4">
                <Label htmlFor="airplane-mode">LIM Analysis</Label>
                <Switch id="airplane-mode" checked={podContData.limAnalysis} onCheckedChange={(e) => setPodContData((prev: any) => ({ ...prev, limAnalysis: e }))} />
            </div>
            <Separator />
            <div>
                <p className='font-bold'>Levitation</p>
                <div className="flex gap-2">

                    <Button
                        className="w-1/2"
                        aria-label="Flip Horizontal"
                        onClick={handleLeviPower}
                    >
                        Power Levi.
                    </Button>
                    <Button
                        className="w-1/2"
                        aria-label="Flip Vertical"
                        onClick={handleLeviShut}
                        variant='secondary'
                    >
                        Stop Levi.
                    </Button>
                </div>
                <div className="flex items-center justify-between space-x-2 my-2">
                    <Label htmlFor="airplane-mode">Lateral</Label>
                    <Switch id="airplane-mode"
                        // onCheckedChange={(e) => setLIMMode({ lateral: e, longitudnal: LIMMode.longitudnal })}
                    />
                </div>
                <div className="flex items-center justify-between space-x-2 my-2">
                    <Label htmlFor="airplane-mode">Longitudinal</Label>
                    <Switch id="airplane-mode"
                        // onCheckedChange={(e) => setLIMMode({ lateral: LIMMode.lateral, longitudnal: e })}
                    />
                </div>
                <div className="flex items-center justify-between space-x-2 my-2 mt-4">
                    <Label htmlFor="airplane-mode">Levitation Analysis</Label>
                    <Switch id="airplane-mode" 
                    checked={podContData.levitationAnalysis} 
                    onCheckedChange={(e) => setPodContData((prev: any) => ({ ...prev, levitationAnalysis: e }))} />
                </div>
            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2 my-2">
                <Label htmlFor="airplane-mode">Cooling Pump</Label>
                <Switch id="airplane-mode" onCheckedChange={(e)=> e == true ? handleCoolingPower() : handleCoolingShut()} />
            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2 my-2">
                <Label htmlFor="airplane-mode">MVCU</Label>
                <span className='font-bold text-green-700 bg-muted px-2 text-sm rounded-sm'>Ok</span>
            </div>
            <div className="flex items-center justify-between space-x-2 my-2">
                <Label htmlFor="airplane-mode">Breaking VCU</Label>
                <span className='font-bold text-green-700 bg-muted px-2 text-sm rounded-sm'>Ok</span>
            </div>
            <div className="flex items-center justify-between space-x-2 my-2">
                <Label htmlFor="airplane-mode">Levitation VCU</Label>
                <span className='font-bold text-green-700 bg-muted px-2 text-sm rounded-sm'>Ok</span>
            </div>
            <div className="flex items-center justify-between space-x-2 my-2">
                <Label htmlFor="airplane-mode">IMD Status</Label>
                <span className='font-bold text-green-700 bg-muted px-2 text-sm rounded-sm'>Ok</span>
            </div>

        </div>
    )
}

export default SidebarControl