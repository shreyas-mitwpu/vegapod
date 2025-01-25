// import React, { useState, DragEvent } from "react";
import Modal from "@/app/modules/modal/Modal";
import { MyChart } from "@/app/modules/charts/MyChart";
import MyTable from "@/app/modules/table/MyTable";

import Dashboard from "@/components/dnd/DragNDrop";
// import Dashboard from "@/components/dnd/Dnd-2";
// import Model from "@/app/modules/modal/Pod-model";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
import Three from '@/app/modules/modal/Three';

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
      <Dashboard componentArray={components} />

      <Three/>
    </>
  );
};

export default General;
