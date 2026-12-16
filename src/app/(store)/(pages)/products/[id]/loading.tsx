import { Container } from "@/app/(store)/components/Container";
import { Skeleton } from "@/shared/components";
import React from "react";

export default function Loading() {
   return (
      <Container className="grid grid-cols-12 gap-3 my-4">
         <div className="col-span-12">
            <Skeleton className="h-10 w-full" />
         </div>
         <div className="col-span-12 md:col-span-4">
            <Skeleton className="h-[350px] max-w-[400px]" />
            <div className="flex gap-3 mt-2">
               <Skeleton className="h-[80px] w-[80px]" />
               <Skeleton className="h-[80px] w-[80px]" />
               <Skeleton className="h-[80px] w-[80px]" />
            </div>
         </div>
         <div className="col-span-12 md:col-span-8">
            <div className="flex flex-col gap-3">
               <Skeleton className="h-16 w-[70%]" />
               <Skeleton className="h-10 w-52" />
               <Skeleton className="h-[400px] w-full" />
            </div>
         </div>
      </Container>
   );
}
