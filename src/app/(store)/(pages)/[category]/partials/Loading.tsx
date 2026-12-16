import { Container } from "@/app/(store)/components/Container";
import { Card, Skeleton } from "@/shared/components";
import React from "react";

export function CategoryLoading() {
   return (
      <Container className="flex flex-col md:flex-row gap-6 mt-3">
         <div className="hidden md:block md:w-[270px]">
            <div className="flex justify-between mb-3 ">
               <Skeleton className="w-[130px] h-[30px]" />
               <Skeleton className="w-[50px] h-[30px]" />
            </div>
            <Skeleton className="md:w-full h-[65vh]" />
         </div>

         <div className="w-full">
            <div className="flex justify-between mb-2">
               <Skeleton className="w-[100px] h-[30px]" />
               <Skeleton className="w-[50px] h-[30px]" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-3 min-h-[80vh]">
               <ProductsLoading />
            </div>
         </div>
      </Container>
   );
}

export function ProductsLoading() {
   return (
      <>
         {[1, 2, 3, 4, 5, 6, 7,8].map(() => (
            <div>
               <div>
                  <div className="w-full flex justify-center">
                     <Skeleton className="h-[130px] md:h-[220px] w-full" />
                  </div>
                  <div className="py-3">
                     <div className="space-y-1 mb-2">
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-5/6" />
                     </div>
                     <Skeleton className="h-6 w-16 mb-3" />
                     <Skeleton className="h-9 w-full" />
                  </div>
               </div>
            </div>
         ))}
      </>
   );
}
