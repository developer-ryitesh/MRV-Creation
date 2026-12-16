"use client";
import React from "react";
import { Container } from "../../../components/Container";
import { Breadcrum } from "@/shared/components";
import { FaShoppingCart } from "react-icons/fa";
import RedirectLogin from "../partial/RedirectLogin";
import Payment from "../partial/Payment";
import { FaMapLocationDot } from "react-icons/fa6";
import { MdOutlinePayments } from "react-icons/md";
import TimeLine from "../../../components/TimeLine";
import useCheckoutController from "./checkout.controller";
import CartDetails from "../../cart/partials/CartDetails";
import ShippingAddress from "../partial/ShippingAddress";
import { CheckoutProvider } from "../context";
import CartSummary from "../partial/CartSummary";

function Page() {
   const ctrl = useCheckoutController();
   return (
      <Container className="min-h-[70vh]">
         <Breadcrum
            className="bg-white"
            pathList={[
               { label: "Home", link: "/" }, //
               { label: "Checkout" },
            ]}
         />
         <div className="grid grid-cols-12 md:gap-8 pb-3">
            <div className="col-span-12 lg:col-span-8">
               {!ctrl?.userSession?.data?.email ? (
                  <RedirectLogin />
               ) : (
                  <TimeLine
                     items={[
                        {
                           label: (
                              <div>
                                 <FaShoppingCart size={24} className="mx-auto" />
                                 <span className="text-sm">Summary</span>
                              </div>
                           ),
                           active: Boolean(ctrl.userSession?.data?.email),
                           render: <CartSummary />,
                        }, //
                        {
                           label: (
                              <div>
                                 <FaMapLocationDot size={24} className="mx-auto" />
                                 <span className="text-sm">Delivery Address</span>
                              </div>
                           ),
                           active: ctrl.checkoutState.step > 1,
                           render: <ShippingAddress />,
                        }, //
                        {
                           label: (
                              <div>
                                 <MdOutlinePayments size={24} className="mx-auto" />
                                 <span className="text-sm">Payment</span>
                              </div>
                           ),
                           active: ctrl.checkoutState.step > 2,
                           render: <Payment />,
                        }, //
                     ]}
                  />
               )}
            </div>
            {ctrl.userSession?.data?.email && (
               <div className="col-span-12 lg:col-span-4">
                  <CartDetails />
               </div>
            )}
         </div>
      </Container>
   );
}

export default function CheckoutView() {
   return (
      <CheckoutProvider>
         <Page />
      </CheckoutProvider>
   );
}
