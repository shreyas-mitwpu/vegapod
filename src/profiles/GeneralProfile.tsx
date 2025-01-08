import { MyChart } from "@/app/modules/charts/MyChart";
import MyTable from "@/app/modules/table/MyTable";
import Modal from "@/app/modules/modal/Modal";

const General = () => {
  return (
    <>
      <div className="">
        <Modal />
        <MyChart dataTypes={["desktop"]} />
        <MyTable />
      </div>
    </>
  );
};

export default General;
