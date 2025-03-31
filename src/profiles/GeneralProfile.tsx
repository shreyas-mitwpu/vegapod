// import MyTable from "@/app/modules/table/MyTable";

import Board from "@/components/layout/dnd"
import GlobalSensorChartView from "@/components/profile-comp/GlobalSensorChartView"
import GlobalSensorTableView from "@/components/profile-comp/GlobalSensorTableView"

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
      <Board components={comps} />
  )
}

export default General