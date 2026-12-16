"use client";
import { cartActions, cartService } from "@/app/(store)/services/cart.service";
import { IProduct } from "@/app/(store)/types/product.type";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Button2 } from "@/shared/ui";
import React from "react";
import { FaArrowRight, FaShoppingCart } from "react-icons/fa";

export default function AddToCart({ product }: { product: IProduct }) {
   const dispatch = useAppDispatch();
   const { addToCart, getToCart } = useAppSelector((state) => state.store.cart);

   const onAddToCart = async (productId: string) => {
      try {
         const data = await dispatch(cartService.addToCart.api({ qty: 1, productId })).unwrap();
         dispatch(cartActions.setCart(data.data));
      } catch (error) {
         return;
      }
   };
   return (
      <div className="my-3">
         {getToCart.data?.items?.some((_) => _.productId == product?.id) ? (
            <Button2 href="/cart" variant="default" accent="primary">
               Go To Cart <FaArrowRight size={16} />
            </Button2>
         ) : (
            <Button2 variant="default" accent="primary" onClick={() => onAddToCart(product?.id)} loading={addToCart.isLoading}>
               Add To Cart <FaShoppingCart size={16} />
            </Button2>
         )}
      </div>
   );
}
