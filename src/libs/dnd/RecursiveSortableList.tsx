"use client";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

import SortableItem from "./SortableItem";

export type NestedItem = {
   id: number;
   name: string;
   children?: NestedItem[];
};

export default function RecursiveSortableList({ items, renderItem }: { items: NestedItem[]; renderItem: (item: NestedItem, drag: any) => React.ReactNode }) {
   return (
      <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
         {items.map((item) => (
            <SortableItem key={item.id} id={item.id}>
               {(drag) => (
                  <>
                     {renderItem(item, drag)}
                     {item.children && item.children.length > 0 && (
                        <div className="pl-6">
                           <RecursiveSortableList items={item.children} renderItem={renderItem} />
                        </div>
                     )}
                  </>
               )}
            </SortableItem>
         ))}
      </SortableContext>
   );
}
