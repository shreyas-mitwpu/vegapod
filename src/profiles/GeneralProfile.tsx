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

import Board from "@/components/dnd/DnD";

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

  const comps = {
    'todo': {
      id: 'todo',
      title: 'To Do',
      cards: [
        {
          id: 'card-1',
          content: <Modal />,
        },
        {
          id: 'card-2',
          content: <MyChart dataTypes={["desktop"]} />,
        }
      ]
    },
    'inProgress': {
      id: 'inProgress',
      title: 'In Progress',
      cards: [
        {
          id: 'card-3',
          content: <MyTable />,
        }
      ]
    },
    'done': {
      id: 'done',
      title: 'Done',
      cards: [
        {
          id: 'card-4',
          content: <MyTable />,
        }
      ]
    }
  }

  return (
    <>
      {/* <Dashboard componentArray={components} /> */}

      <Board components={comps}/>

      <Three/>
    </>
  );
};

export default General;
