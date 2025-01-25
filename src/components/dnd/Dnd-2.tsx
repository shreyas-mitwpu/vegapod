import React, { useState, MouseEvent } from "react";

interface Component {
  id: number;
  content: React.ReactNode;
}

const Dashboard = ({ componentArray }: { componentArray: Component[] }) => {
  const [components, setComponents] = useState<Component[]>(componentArray);

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>, index: number) => {
    setDraggedIndex(index);
    setIsDragging(true);
    setPosition({
      x: e.clientX - (e.target as HTMLDivElement).offsetLeft,
      y: e.clientY - (e.target as HTMLDivElement).offsetTop,
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isDragging && draggedIndex !== null) {
      const newX = e.clientX - position.x;
      const newY = e.clientY - position.y;

      const element = document.getElementById(`draggable-${draggedIndex}`);
      if (element) {
        element.style.transform = `translate(${newX}px, ${newY}px)`;
      }
    }
  };

  const handleMouseUp = () => {
    if (isDragging && draggedIndex !== null) {
      const element = document.getElementById(`draggable-${draggedIndex}`);
      if (element) {
        // Reset transform after the drop
        element.style.transform = "none";
      }
      setDraggedIndex(null);
      setIsDragging(false);
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp} // Stop dragging if the mouse leaves the container
    >
      <h1 className="text-2xl font-bold mb-6">General Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {components.map((component, index) => (
          <div
            key={component.id}
            id={`draggable-${index}`}
            className="h-fit cursor-grab"
            onMouseDown={(e) => handleMouseDown(e, index)}
            style={{ position: "relative" }} // Required for transform
          >
            {component.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
