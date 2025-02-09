import React, { useState } from "react";
import { DndContext, closestCorners, useSensors, useSensor, PointerSensor,  DragOverEvent, DragEndEvent, } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { ColumnsState,  BoardProps } from "./types";

import { Column } from "./coloumn";


const Board: React.FC<BoardProps> = ({ components }) => {
  const [columns, setColumns] = useState<ColumnsState>(components);

  // const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const findContainer = (id: string): string | undefined => {
    if (id in columns) return id;

    const container = Object.keys(columns).find((key) =>
      columns[key].cards.some((card) => card.id === id)
    );

    return container;
  };

  // const handleDragStart = (event: DragStartEvent): void => {
  //   const { active } = event;
  //   setActiveId(active.id.toString());
  // };

  const handleDragOver = (event: DragOverEvent): void => {
    const { active, over } = event;

    if (!over) return;

    const activeContainer = findContainer(active.id.toString());
    const overContainer = findContainer(over.id.toString());

    // If over.id is a column id, use it directly
    const actualOverContainer = overContainer || over.id.toString();

    if (!activeContainer || activeContainer === actualOverContainer) {
      return;
    }

    setColumns(prev => {
      const activeCards = prev[activeContainer].cards;
      const overCards = prev[actualOverContainer].cards;

      const activeIndex = activeCards.findIndex(card => card.id === active.id);
      const activeCard = activeCards[activeIndex];

      return {
        ...prev,
        [activeContainer]: {
          ...prev[activeContainer],
          cards: prev[activeContainer].cards.filter(card => card.id !== active.id)
        },
        [actualOverContainer]: {
          ...prev[actualOverContainer],
          cards: [...overCards, activeCard]
        }
      };
    });
  };

  const handleDragEnd = (event: DragEndEvent): void => {
    const { active, over } = event;

    if (!over) return;

    const activeContainer = findContainer(active.id.toString());
    const overContainer = findContainer(over.id.toString());

    // If over.id is a column id, use it directly
    const actualOverContainer = overContainer || over.id.toString();

    if (!activeContainer) return;

    if (activeContainer === actualOverContainer) {
      const container = columns[activeContainer];
      const oldIndex = container.cards.findIndex(card => card.id === active.id);
      const newIndex = container.cards.findIndex(card => card.id === over.id);

      if (oldIndex !== newIndex) {
        setColumns(prev => ({
          ...prev,
          [activeContainer]: {
            ...prev[activeContainer],
            cards: arrayMove(prev[activeContainer].cards, oldIndex, newIndex)
          }
        }));
      }
    }

    // setActiveId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      // onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-3 gap-4">
        {Object.keys(columns).map((columnId) => (
          <Column
            key={columnId}
            id={columnId}
            title={columns[columnId].title}
            cards={columns[columnId].cards}
          /> 
        ))}
      </div>
    </DndContext>
  );
};

export default Board;


