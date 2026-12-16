import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Card, LoadingWrapper, Skeleton } from "@/shared/components";
import { formatNumber } from "@/shared/pipes";
import { Button2 } from "@/shared/ui";
import React from "react";

export default function CartDetails({ isCartPage }: { isCartPage?: boolean }) {
   const { getToCart } = useAppSelector((state) => state.store.cart);

   return (
      <LoadingWrapper isLoading={getToCart.isLoading} template={<Skeleton className="h-[250px] w-full" />}>
         {getToCart.data?.items?.length ? (
            <Card className="p-3" heading="ORDER SUMMARY">
               <div className="flex flex-col gap-3">
                  <div className="flex justify-between w-full ">
                     <span>Sub total</span>
                     <span>₹{formatNumber(getToCart?.data?.subTotal)}</span>
                  </div>
                  <div className="flex justify-between w-full">
                     <span>
                        <span>Total</span>
                        {Boolean(getToCart?.data?.taxAmount) && (
                           <span //
                              className="text-xs block">
                              Inclusive of tax
                           </span>
                        )}
                     </span>
                     <span>₹{formatNumber(getToCart?.data?.grandTotal)}</span>
                  </div>
               </div>
               {isCartPage && (
                  <div className="mt-3">
                     <Button2 className="w-full" href="/checkout">
                        Checkout
                     </Button2>
                  </div>
               )}
            </Card>
         ) : (
            ""
         )}
      </LoadingWrapper>
   );
}
