import { Card } from "@/shared/components";
import { Button2 } from "@/shared/ui";
import React from "react";
import AutoRedirect from "./AutoRedirect";
import { ResultType } from "../../page";

export default function PaymentResult({ status, onRedirect }: ResultType) {
   switch (status) {
      case "error":
      case "failed":
         return (
            <Card className="w-[500px] p-10 bg-white">
               <div className="flex flex-col justify-center gap-3">
                  <img src="payment-error.png" alt="error" width={100} height={100} className="mx-auto" />
                  <h2 className="text-center text-2xl">Error Processing Payment</h2>
                  <p className="text-sm text-gray-500 text-center">We couldn’t process your payment. This may happen due to a network issue, insufficient balance, or incorrect payment details.</p>
                  <div>
                     <Button2 onClick={onRedirect} className="w-full" size="lg" accent="error" replace>
                        {" "}
                        Retry
                     </Button2>
                  </div>
               </div>
            </Card>
         );
      case "success":
         return (
            <Card className="w-[500px] p-10 bg-white">
               <div className="flex flex-col justify-center gap-3">
                  <img src="payment-success.png" alt="success" width={100} height={100} className="mx-auto" />

                  <h2 className="text-center text-2xl font-semibold text-green-600">Payment Successful 🎉</h2>

                  <p className="text-sm text-gray-500 text-center">Your payment has been processed successfully. Thank you for your purchase!</p>

                  <div className="mt-2">
                     <Button2 onClick={onRedirect} className="w-full" size="lg" accent="done" replace>
                        Continue
                     </Button2>
                  </div>
                  <AutoRedirect onRedirect={onRedirect} />
               </div>
            </Card>
         );
      default:
         return "";
   }
}
