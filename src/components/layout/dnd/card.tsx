import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CardProps} from "./types";
export const Card: React.FC<CardProps> = ({ content, id }) => {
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