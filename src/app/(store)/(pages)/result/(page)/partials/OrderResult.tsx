import { Card, DigitalTimer } from "@/shared/components";
import { Button2 } from "@/shared/ui";
import React, { useState } from "react";
import AutoRedirect from "./AutoRedirect";
import { ResultType } from "../../page";

export default function OrderResult({ status, onRedirect }: ResultType) {
   if (!status) {
      return "";
   }
   return (
      <Card className="w-[500px] p-10 bg-white">
         <div className="flex flex-col justify-center gap-3">
            <img src="order-success.png" alt="order success" width={100} height={100} className="mx-auto" />
            <h2 className="text-center text-2xl font-semibold text-green-600">Order Placed Successfully 🎉</h2>
            <p className="text-sm text-gray-500 text-center">Thank you for your order! your order has been confirmed.</p>
            <div className="mt-2">
               <Button2 className="w-full" size="lg" accent="done" onClick={onRedirect}>
                  View Order
               </Button2>
            </div>
            <AutoRedirect onRedirect={onRedirect} />
         </div>
      </Card>
   );
}
