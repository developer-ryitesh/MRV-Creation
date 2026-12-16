"use client";
import React from "react";
import CustomerSession from "@/session/customer.session";
import Navbar from "./components/Navbar";
import { Footer } from "./components/Footer";

type Props = Readonly<{ children: React.ReactNode }>;
export default function StoreLayout({ children }: Props) {
   return (
      <CustomerSession>
         <Navbar />
         <div>{children}</div>
         <Footer />
      </CustomerSession>
   );
}
