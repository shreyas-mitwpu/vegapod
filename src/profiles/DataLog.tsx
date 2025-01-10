import DataLogCharts from '@/app/modules/logging/DataLogCharts';
import DataLogTable from '@/app/modules/logging/DataLogTable'
import { RunSelector } from '@/components/profile-comp/run-selector';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from 'react';

const DataLog = () => {
  const [currRun, setCurrRun] = useState(localStorage.getItem('runId') || '');

  return (
    <div>
      <Tabs defaultValue="tab-1">
        <div className='w-full flex gap-2 justify-between items-center'>
          <h1 className="text-xl font-bold  w-full">Log Data of a run</h1>
          <RunSelector onSelect={(e)=>setCurrRun(e)} defaultValue={currRun}/>
          <TabsList>
            <TabsTrigger value="tab-1">Table View</TabsTrigger>
            <TabsTrigger value="tab-2">Chart View</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="tab-1">
          <DataLogTable runId={currRun} />
        </TabsContent>
        <TabsContent value="tab-2">
          <DataLogCharts runId={currRun} />
        </TabsContent>
      </Tabs>

    </div>
  )
}

export default DataLog