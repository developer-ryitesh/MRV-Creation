"use client";
import { usePathname } from "next/navigation";
import React, { ReactNode, useEffect, useState } from "react";

type Props = {
   children: ReactNode;
};
export function WithClient({ children }: Props) {
   const [mounted, setMounted] = useState(false);
   const pathname = usePathname();

   useEffect(() => {
      setMounted(true);
   }, []);

   const loading = !mounted && pathname.startsWith("/"); //csr only for /admin.... routes

   if (loading) {
      return (
         <div className="h-screen flex items-center justify-center">
            <span className="loader" />
         </div>
      );
   }
   return children;
}
