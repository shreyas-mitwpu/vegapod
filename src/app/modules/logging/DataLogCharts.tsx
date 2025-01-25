import  { useEffect, useState } from 'react'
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
        <div className='grid grid-cols-2 gap-4'>
       
        <SensorChartView dataTypes={["BMS_Voltage", "Break_Pressure", "Curr_Cont"]} rawData={runRawData} title='General'/>
        <SensorChartView dataTypes={["BMS_Temp_1", "BMS_Temp_2", "BMS_Temp_3"]} rawData={runRawData} title='BMS Temperature'/>
        <SensorChartView dataTypes={["LIM_Gap_1", "LIM_Gap_2", "LIM_Gap_3", "LIM_Gap_4"]} rawData={runRawData} title='LIM Air Gap'/>


        </div>
    </main>
  )
}

export default DataLogCharts