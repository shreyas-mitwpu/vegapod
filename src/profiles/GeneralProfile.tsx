// import MyTable from "@/app/modules/table/MyTable";

// import Board from "@/components/layout/dnd"
import BrakingChart from "@/components/profile-comp/braking/BrakingChart"
import CoolingChart from "@/components/profile-comp/cooling/CoolingChart"
// import GlobalSensorChartView from "@/components/profile-comp/GlobalSensorChartView"
// import GlobalSensorTableView from "@/components/profile-comp/GlobalSensorTableView"

const General = () => {
  return (
      // <Board components={comps} />
      <div className="grid grid-cols- gap-2">
        {/* <GlobalSensorChartView dataTypes={["BMS_Voltage"]} title="BMS Voltage" animationDuration={0} chartType={"monotone"} lineColor="#F1C40F" unit=' V' />
        <GlobalSensorChartView dataTypes={["Break_Pressure"]} title="Breaking Pressure" animationDuration={0} c        hartType={"monotone"} lineColor="#2ECC71" unit=' Bar' />
        <GlobalSensorChartView dataTypes={["Curr_Cont"]} title="Current Controller" animationDuration={0} chartType={"monotone"} lineColor="#3498DB" unit=' A' />
        <GlobalSensorTableView dataTypes={["BMS_Temp_1", "BMS_Temp_2", "BMS_Temp_3", "BMS_Temp_4", "BMS_Temp_5", "BMS_Temp_6", "BMS_Temp_7", "BMS_Temp_8"]} unit="V" title="BMS Temperature" />
        <GlobalSensorTableView dataTypes={["LIM_Gap_1", "LIM_Gap_2", "LIM_Gap_3", "LIM_Gap_4", "LIM_Gap_5", "LIM_Gap_6", "LIM_Gap_7", "LIM_Gap_8"]} unit="V" title="LIM Air Gap" /> */}
        <BrakingChart dataTypes={["p1", "p2", "p3", "p4"]} title="Braking Pressure" animationDuration={0} chartType={"monotone"} unit=' bar'/>
        <CoolingChart dataTypes={["t1", "t2", "t3", "t4", "t5", "t20"]} title="Cooling Temp" animationDuration={0} chartType={"monotone"} unit=' bar'/>

      </div>
  )
}

export default General


// const comps = {
//   'todo': {
//     id: 'todo',
//     title: 'To Do',
//     cards: [
//       {
//         id: 'card-1',
//         content: <GlobalSensorChartView dataTypes={["br_ps1"]} title="Breaking Pressure 1" animationDuration={0} chartType={"monotone"} lineColor="#F1C40F" unit=' V' />,
//       },
//       {
//         id: 'card-2',
//         content: <GlobalSensorTableView dataTypes={["BMS_Temp_1", "BMS_Temp_2", "BMS_Temp_3", "BMS_Temp_4", "BMS_Temp_5", "BMS_Temp_6", "BMS_Temp_7", "BMS_Temp_8"]} unit="V" title="BMS Temperature" />
//         ,
//       }
//     ]
//   },
//   'inProgress': {
//     id: 'inProgress',
//     title: 'In Progress',
//     cards: [
//       {
//         id: 'card-3',
//         content: <GlobalSensorChartView dataTypes={["Break_Pressure"]} title="Breaking Pressure" animationDuration={0} chartType={"monotone"} lineColor="#2ECC71" unit=' Bar' />
//         ,
//       },
//       {
//         id: 'card-5',
//         content: <GlobalSensorTableView dataTypes={["LIM_Gap_1", "LIM_Gap_2", "LIM_Gap_3", "LIM_Gap_4", "LIM_Gap_5", "LIM_Gap_6", "LIM_Gap_7", "LIM_Gap_8"]} unit="V" title="LIM Air Gap" />

//       }
//     ]
//   },
//   'done': {
//     id: 'done',
//     title: 'Done',
//     cards: [
//       {
//         id: 'card-4',
//         content: <GlobalSensorChartView dataTypes={["Curr_Cont"]} title="Current Controller" animationDuration={0} chartType={"monotone"} lineColor="#3498DB" unit=' A' />
//         ,
//       },
     
//     ]
//   }
// }


 