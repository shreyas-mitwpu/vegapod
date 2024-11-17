import { MyChart } from "@/app/modules/charts/MyChart";
import MyTable from "@/app/modules/table/MyTable";

const General = () => {
  return (
    <div >

      <MyChart dataTypes={["desktop"]} />
      <MyTable/>



    </div>
  )
}

export default General