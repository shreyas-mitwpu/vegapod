import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'

const SidebarControl = () => {
    return (
        <div className='p-2 space-y-3'>
                        <Separator />

            <div>
                <div className="flex gap-2">

                    <Button
                        className="w-1/2"
                        variant='warning'
                        aria-label="Flip Horizontal"
                        onClick={() => localStorage.setItem('controlData', "1")}
                    >
                        Apply Break
                    </Button>
                    <Button
                        className="w-1/2"
                        aria-label="Flip Vertical"
                        onClick={() => localStorage.setItem('controlData', "0")}
                    >
                        Release Break
                    </Button>
                </div>
                <div className="flex items-center justify-between space-x-2 my-2 mt-4">
                    <Label htmlFor="airplane-mode">Breaking Analysis</Label>
                    <Switch id="airplane-mode" />
                </div>
            </div>
            <Separator />
            <div className="flex gap-2">

                <Button
                    className="w-1/2 bg-green-600 hover:bg-green-700"
                    aria-label="Flip Horizontal"
                    variant='secondary'
                    onClick={() => localStorage.setItem('controlData', "1")}
                >
                    Power LIM
                </Button>
                <Button
                    className="w-1/2"
                    aria-label="Flip Vertical"
                    onClick={() => localStorage.setItem('controlData', "0")}
                >
                    Stop LIM
                </Button>
            </div>

            <Separator />
            <div>
                <p className='font-bold'>Levitation</p>
                <div className="flex items-center justify-between space-x-2 my-2">
                    <Label htmlFor="airplane-mode">Lateral</Label>
                    <Switch id="airplane-mode" />
                </div>
                <div className="flex items-center justify-between space-x-2 my-2">
                    <Label htmlFor="airplane-mode">Longitudinal</Label>
                    <Switch id="airplane-mode" />
                </div>

            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2 my-2">
                <Label htmlFor="airplane-mode">Cooling Pump</Label>
                <Switch id="airplane-mode" />
            </div>

        </div>
    )
}

export default SidebarControl