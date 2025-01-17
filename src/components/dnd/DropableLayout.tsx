import { DndContext } from "@dnd-kit/core";
import React, { ReactNode, useState } from "react";
import { DroppableArea } from "./DropableArea";

interface LayoutProps{
  children: ReactNode,
  componentArray: Array<object>
}

const DropableLayout = ({ children, componentArray }: LayoutProps) => {
  const [isDropped, setIsDropped] = useState(false);
  // const [isDropped2, setIsDropped2] = useState(false);

  const contents = [
    {
      id: 'modal',
      content: <div>Modal</div>
    },
    {
      id: 'chart',
      content: <div>Chart</div>,
    }
  ]

  const [content, setContent] = useState<Array<object>>(contents);

  

  return (
    <div>
      <DndContext onDragEnd={handleDragEnd}>

        {!isDropped ? children : null}

        <DroppableArea key={"qwer"} id={'modal'}>

          {isDropped ? (
            <div className="border border-dashed p-2 h-80 rounded-lg">
            Drop Here 1
            {children}
          </div>
          ) : (
            <div className="border border-dashed p-2 h-80 rounded-lg">
              Drop Here 1
            </div>
          )}
          
        </DroppableArea>

        {/* {
          dropables.map((id) => (
            <DroppableArea key={id}>
              {isDropped ? (
                <div className="border border-dashed p-2 h-80 rounded-lg">
                Drop Here {dropable}
                {children}
              </div>
              ) : (
                <div className="border border-dashed p-2 h-80 rounded-lg">
                  Drop Here {dropable}
                </div>
              )}
            </DroppableArea>
          ))
        } */}


        {/* <DroppableArea key={"qwerwe"}>
          {isDropped2 ? (
            <div className="border border-dashed p-2 h-80 rounded-lg">
              Drop Here 2
              {children}
            </div>
          ) : (
            <div className="border border-dashed p-2 h-80 rounded-lg">
              Drop Here 2
            </div>
          )}
        </DroppableArea> */}
      </DndContext>
    </div>
  );
  function handleDragEnd(event: any) {
    if (event.over && event.over.id === "droppable") {
      setIsDropped(true);
      // setIsDropped2(true);
    }
  }
};

export default DropableLayout;
