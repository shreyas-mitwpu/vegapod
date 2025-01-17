// import React, { useState, DragEvent } from "react";
import Modal from "@/app/modules/modal/Modal";
import { MyChart } from "@/app/modules/charts/MyChart";
import MyTable from "@/app/modules/table/MyTable";

import Dashboard from "@/components/dnd/DragNDrop";
import Model from "@/app/modules/modal/Model-3D";


const General = () => {
  
  const components = [
    {
      id: 1,
      content: <Modal />,
    },
    {
      id: 2,
      content: <MyChart dataTypes={["desktop"]} />,
    },
    {
      id: 3,
      content: <MyTable />,
    },
    {
      id: 4,
      content: <MyTable />,
    },
  ];

  return (
    <>
      <Dashboard componentArray={components}/>
      {/* <Model/> */}
    </>
  );
};

export default General;
