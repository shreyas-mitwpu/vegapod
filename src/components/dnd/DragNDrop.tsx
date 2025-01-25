import React, { useState, DragEvent, MouseEvent } from "react";

interface Component {
  id: number;
  content: React.ReactNode;
}

const   Dashboard = ({ componentArray }: { componentArray: Component[] }) => {
  const [components, setcomponents] = useState<Component[]>(componentArray);

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: DragEvent<HTMLDivElement>, index: number) => {
    setDraggedIndex(index);
    
    // const emptyImage = new Image();
    // emptyImage.src = '';

  };

  

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex === null) return;

    setcomponents((prevcomponents) => {
      const newcomponents = [...prevcomponents];

      [newcomponents[dropIndex], newcomponents[draggedIndex]] = [newcomponents[draggedIndex], newcomponents[dropIndex]];
      return newcomponents;
    });

    setDraggedIndex(null);
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">General Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {components.map((component, index) => (
          <div
            key={component.id}  
            className="h-fit"
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => {
              e.preventDefault();
              handleDragOver(e);
            }}
            onDrop={(e) => handleDrop(e, index)}
          >
            {component.content}
          </div>
        ))}
      </div>
    </>
  );
};

export default Dashboard;
