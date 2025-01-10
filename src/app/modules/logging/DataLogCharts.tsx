import React, { useEffect, useState } from 'react'
import { MyChart } from '../charts/MyChart';
import SensorChartView from './_components/SensorChartView';

const DataLogCharts = ({ runId }: { runId: string }) => {
    const [runRawData, setRunRawData] = useState([]);
    const fetchRawData = async () => {
        try {
          const response = await fetch(`http://localhost:3000/rawData?runId=${runId}`); // Replace with your API endpoint
          const data = await response.json();
          setRunRawData(data);
        } catch (error) {
          console.error("Error fetching raw data:", error);
        }
      }
      useEffect(() => {
        fetchRawData();
      }, [runId])
  return (
    <main>
        <div className='flex gap-4'>
       
        <SensorChartView dataTypes={["value1", "value2", "value3"]} rawData={runRawData} title='Sensor Data'/>
      

        </div>
    </main>
  )
}

export default DataLogCharts