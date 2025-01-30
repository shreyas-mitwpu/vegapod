import React from "react";
import { useDroppable, } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ColumnProps } from "./types";
import { Card } from "./card";
export const Column: React.FC<ColumnProps> = ({ id, title, cards }) => {
    const { setNodeRef } = useDroppable({
        id
    });

    return (
        <div
            ref={setNodeRef}
            className="rounded-2xl space-y-4"
        >
            {/* <h2 className="font-bold text-xl">{title}</h2> */}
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