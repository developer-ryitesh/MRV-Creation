import React from "react";
import CartList from "../../cart/partials/CartList";
import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Button2 } from "@/shared/ui";
import { useCheckoutContext } from "../context";

export default function CartSummary() {
   const { getToCart } = useAppSelector((state) => state.store.cart);
   const ctx = useCheckoutContext();
   const cartId = getToCart.data?.cartId;

   const onSaveCart = () => {
      ctx.setState((prev) => ({ ...prev, cartId: cartId as string, step: 2 }));
   };

   return (
      <>
         <CartList />
         {getToCart.data?.items?.length && (
            <div className="flex justify-end mt-3">
               <Button2 type="button" size="md" variant="default" accent="primary" onClick={onSaveCart}>
                  Next
               </Button2>
            </div>
         )}
      </>
   );
}
