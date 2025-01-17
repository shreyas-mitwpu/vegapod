import React, { useState, DragEvent } from "react";


interface Component {
  id: number;
  content: React.ReactNode;
}

const Dashboard = ({componentArray}: {componentArray: Component[]}) => {
  const [components, setcomponents] = useState<Component[]>(componentArray);

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: DragEvent<HTMLDivElement>, index: number) => {
    setDraggedIndex(index);
    // e.currentTarget.classList.add("opacity-50");
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex === null) return;

    setcomponents((prevcomponents) => {
      const newcomponents = [...prevcomponents];
      const [draggedCard] = newcomponents.splice(draggedIndex, 1);
      newcomponents.splice(dropIndex, 0, draggedCard);
      return newcomponents;
    });

    setDraggedIndex(null);
  };



  return (
    <div className="p-6 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">General Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {components.map((component, index) => (
          <div
            className="h-fit"
            draggable
            onDragStart={(e) => handleDragStart(e, index)} 
            onDragOver={(e) => {
              e.preventDefault();
              handleDragOver(e);
            }}
            onDrop={(e) => handleDrop(e, index)} 
            key={index}
            
          >
            {component.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
