"use client";
import React, { useRef } from "react";
import Navbar from "./components/Navbar";
import { usePathname } from "next/navigation";
import Footer from "./components/Footer";
import DashboadLinks from "./components/DashboadLinks";
import Link from "next/link";
import { IoSettingsSharp } from "react-icons/io5";
import { OffCanvas } from "@/shared/components";
import { useMediaQuery } from "@/shared/hooks";
import AdminSession from "@/session/admin.session";

type Props = Readonly<{ children: React.ReactNode }>;
export default function AdminLayout({ children }: Props) {
   const offCanvasRef = useRef<any>(null);
   const screen = useMediaQuery();
   const pathname = usePathname();

   if (pathname.startsWith("/admin/auth")) return children;

   return (
      <AdminSession>
         <main className="flex">
            <Navbar offCanvasRef={offCanvasRef} />
            <OffCanvas ref={offCanvasRef} isFragment={screen.md} direction="left" width="240px">
               <aside className="w-[240px] flex-shrink-0 bg-gray-50 h-screen relative">
                  <DashboadLinks offCanvasRef={offCanvasRef} />
                  <div className="p-3 bg-white w-full">
                     <Link href="/admin/settings/store" className="flex items-center gap-3 ">
                        <IoSettingsSharp /> <span className="text-[11px] uppercase block my-[10px] font-medium">Setting</span>
                     </Link>
                  </div>
               </aside>
            </OffCanvas>
            <div className="bg-[#f6f6f7fc] w-full">
               <div className="h-screen overflow-y-auto pt-[65px]">
                  {children}
                  <Footer />
               </div>
            </div>
         </main>
      </AdminSession>
   );
}
