"use client";

import { cartActions, cartService } from "@/app/(store)/services/cart.service";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Button2 } from "@/shared/ui";
import React from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaMinus, FaPlus } from "react-icons/fa";

type Props = {
   productId: string;
   qty: number;
};

export default function QuantityAction({ productId, qty }: Props) {
   const { updateToCart, cardActionId } = useAppSelector((state) => state.store.cart);
   const dispatch = useAppDispatch();

   const onIncrease = async () => {
      try {
         const data = await dispatch(cartService.updateToCart.api({ itemId: productId, qty: qty + 1 })).unwrap();
         dispatch(cartActions.setCart(data?.data));
      } catch (error) {
         return;
      }
   };

   const onDecrease = async () => {
      try {
         const data = await dispatch(cartService.updateToCart.api({ itemId: productId, qty: qty - 1 })).unwrap();
         dispatch(cartActions.setCart(data?.data));
      } catch (error) {
         return;
      }
   };

   return (
      <div className="border border-gray-200 inline-flex items-center py-1">
         <Button2 variant="text" size="xs" accent="primary" onClick={onDecrease} disabled={qty === 1}>
            <FaMinus size={14} />
         </Button2>
         {updateToCart.isLoading && cardActionId === productId ? ( //
            <AiOutlineLoading3Quarters className="spin" />
         ) : (
            <span className="px-2">{qty}</span>
         )}
         <Button2 variant="text" size="xs" accent="primary" onClick={onIncrease}>
            <FaPlus size={14} />
         </Button2>
      </div>
   );
}
