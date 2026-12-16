"use client";
import { DndContext, closestCenter, PointerSensor, useSensors, useSensor, DragEndEvent } from "@dnd-kit/core";

export default function DndProvider({ children, onDragEnd }: { children: React.ReactNode; onDragEnd: (event: DragEndEvent) => void }) {
   const sensors = useSensors(useSensor(PointerSensor));

   return (
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
         {children}
      </DndContext>
   );
}
