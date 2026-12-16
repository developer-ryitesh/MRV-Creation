export { default as DndProvider } from "./DndProvider";
export { default as RecursiveSortableList } from "./RecursiveSortableList";
export { default as SortableItem } from "./SortableItem";
export * from "./helpers";

/*

"use client";
import { useState } from "react";
import { DndProvider, RecursiveSortableList, moveItemInTree } from "@/libs/dnd";
import { DragEndEvent } from "@dnd-kit/core";
import { Breadcrum } from "@/shared/components";

export default function Page() {
   const [list, setList] = useState([
      { id: 1, name: "Parent 1", children: [{ id: 11, name: "Child 1" }] },
      { id: 2, name: "Parent 2" },
      { id: 3, name: "Parent 3", children: [{ id: 31, name: "Child A" },{ id: 32, name: "Child B", childrean:[{ id: 31, name: "Child A" }] }] },
   ]);

   const handleDragEnd = (e: DragEndEvent) => {
      if (!e.over) return;
      setList(moveItemInTree(list, e.active.id as any, e.over.id as any));
   };

   return (
      <div className="p-6">
         <Breadcrum pathList={[{label:"vasu",link:"vasu"},{label:"singh",link:"singh"}]} />
         <h2 className="text-lg mb-4">Nested Drag & Drop</h2>

         <DndProvider onDragEnd={handleDragEnd}>
            <RecursiveSortableList
               items={list}
               renderItem={(item, drag) => (
                  <div className="flex gap-3 items-center">
                     <button {...drag.listeners} className="cursor-move">
                        <img src="/icons/drag-icon.svg" width={18} />
                     </button>
                     <span className="text-sm">{item.name}</span>
                  </div>
               )}
            />
         </DndProvider>
      </div>
   );
}

*/
