"use client";
import React from "react";
import { Breadcrum } from "@/shared/components";
import { Container } from "@/app/(store)/components/Container";
import CartList from "../partials/CartList";
import CartDetails from "../partials/CartDetails";

export default function CartView() {
   return (
      <Container>
         <div className="my-6">
            <Breadcrum
               pathList={[
                  { label: "Home", link: "/" }, //
                  { label: "Shopping cart" }, //
               ]}
            />
         </div>
         <div className="min-h-[70vh]">
            <div className="grid grid-cols-12 gap-3">
               <div className="col-span-12 md:col-span-8">
                  <CartList />
               </div>
               <div className="col-span-12 md:col-span-4">
                  <CartDetails isCartPage />
               </div>
            </div>
         </div>
      </Container>
   );
}
