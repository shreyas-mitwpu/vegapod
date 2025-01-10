import { MyChart } from "@/app/modules/charts/MyChart";
import MyTable from "@/app/modules/table/MyTable";
import Modal from "@/app/modules/modal/Modal";
// import { DragDropContext, Draggable } from "react-beautiful-dnd";
import Draggable from "react-draggable";

const General = () => {
  return (
    <>
      <div className="">
        <Draggable>
          <div className=" ">
            <Modal />
          </div>
        </Draggable>

        <Draggable>
          <div className="w-fit">
            <MyChart dataTypes={["desktop"]} />
          </div>
        </Draggable>

        <Draggable>
          <div className="w-fit">
            <MyTable />
          </div>
        </Draggable>
      </div>
    </>
  );
};

export default General;
