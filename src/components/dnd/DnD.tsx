import React, { useState, ReactNode } from "react";
import {
  DndContext,
  closestCorners,
  DragOverlay,
  useSensors,
  useSensor,
  PointerSensor,
  useDroppable,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
  useSortable
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// Type definitions
interface CardType {
  id: string;
  content: ReactNode;
}

interface ColumnType {
  id: string;
  title: string;
  cards: CardType[];
}

interface ColumnsState {
  [key: string]: ColumnType;
}

interface CardProps {
  content: ReactNode;
  id: string;
}

interface ColumnProps {
  id: string;
  title: string;
  cards: CardType[];
}

interface BoardProps {
  components: ColumnsState;
}

const Card: React.FC<CardProps> = ({ content, id }) => {
  const { 
    attributes, 
    listeners, 
    setNodeRef, 
    transform, 
    transition 
  } = useSortable({ id });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className="rounded-xl hover:cursor-grab active:cursor-grabbing"
      style={style}
    >
      {content}
    </div>
  );
};

const Column: React.FC<ColumnProps> = ({ id, title, cards }) => {
  const { setNodeRef } = useDroppable({
    id
  });

  return (
    <div 
      ref={setNodeRef}
      className="rounded-2xl space-y-4 w-1/3"
    >
      <h2 className="font-bold text-xl">{title}</h2>
      <SortableContext items={cards} strategy={verticalListSortingStrategy}>
        <div className="space-y-3 min-h-[100px]">
          {cards.map((card) => (
            <Card key={card.id} id={card.id} content={card.content} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

const Board: React.FC<BoardProps> = ({components}) => {
  const [columns, setColumns] = useState<ColumnsState>(components);

  const [activeId, setActiveId] = useState<string | null>(null);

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

  const handleDragStart = (event: DragStartEvent): void => {
    const { active } = event;
    setActiveId(active.id.toString());
  };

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

    setActiveId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex">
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