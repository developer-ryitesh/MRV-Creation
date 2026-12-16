"use client";
import React from "react";
import PaymentResult from "./partials/PaymentResult";
import OrderResult from "./partials/OrderResult";
import { useRouter } from "next/navigation";
import { ResultParamType } from "../page";

export default function ResultView({ type, status, redirect }: ResultParamType) {
   const router = useRouter();

   const onRedirect = () => {
      if (redirect) router.replace(redirect);
   };
   
   return (
      <div className="min-h-[84vh] flex flex-col justify-center items-center">
         {
            {
               payment: <PaymentResult status={status} onRedirect={onRedirect} />,
               order: <OrderResult status={status} onRedirect={onRedirect} />,
            }[type]
         }
      </div>
   );
}
