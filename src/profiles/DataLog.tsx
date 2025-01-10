import DataLogTable from '@/app/modules/logging/DataLogTable'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DataLog = () => {
  return (
    <div>
      <Tabs defaultValue="tab-1">
        <div className='w-full flex justify-between items-center'>
          <h1 className="text-xl font-bold  w-full">Log Data of a run</h1>

          <TabsList>
            <TabsTrigger value="tab-1">Table View</TabsTrigger>
            <TabsTrigger value="tab-2">Chart View</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="tab-1">
          <DataLogTable runId={localStorage.getItem('runId') || ""} />
        </TabsContent>
        <TabsContent value="tab-2">
          <p className="p-4 text-center text-xs text-muted-foreground">Content for Chart View</p>
        </TabsContent>
      </Tabs>

    </div>
  )
}

export default DataLog