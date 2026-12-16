import { Skeleton } from "@/shared/components";
import React from "react";

export default function SearchLoading() {
   return (
      <div className="flex flex-col gap-2 mt-2">
         <Skeleton className="h-5 w-[100px]" />
         {[1, 2, 3].map(() => (
            <div className="flex gap-4 p-3">
               <div>
                  <Skeleton className="h-[70px] w-[70px]" />
               </div>
               <div className="flex flex-col gap-2 w-full">
                  <Skeleton className="h-3 w-[50%]" />
                  <Skeleton className="h-3 w-[40%]" />
                  <Skeleton className="h-6 w-[10%]" />
               </div>
            </div>
         ))}
      </div>
   );
}
