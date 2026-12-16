import React from "react";
import QuantityAction from "./QuantityAction";
import { Button2 } from "@/shared/ui";
import { FaArrowRight, FaTrash } from "react-icons/fa";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { cartActions, cartService } from "@/app/(store)/services/cart.service";
import Link from "next/link";
import { formatNumber } from "@/shared/pipes";
import { Card, LoadingWrapper, NoData, Skeleton } from "@/shared/components";

export default function CartList() {
   const { getToCart, removeToCart, cardActionId } = useAppSelector((state) => state.store.cart);
   const dispatch = useAppDispatch();

   const onRemoveToCart = async (id: string) => {
      try {
         const data = await dispatch(cartService.removeToCart.api(id)).unwrap();
         dispatch(cartActions.setCart(data?.data));
      } catch (error) {
         return;
      }
   };
   return (
      <LoadingWrapper
         isLoading={getToCart.isLoading}
         template={
            <div className="flex flex-col gap-2">
               <Skeleton className="h-[80px]" />
               <Skeleton className="h-[80px]" />
               <Skeleton className="h-[80px]" />
            </div>
         }>
         <Card className="p-3 w-full" heading="SHOPPING CART">
            {getToCart.data?.items?.length ? (
               <table className="w-full">
                  <thead>
                     <tr className="hidden md:grid grid-cols-12">
                        <td className="col-span-6 py-2">
                           <span className="text-left text-md font-semibold text-gray-600  uppercase">Product</span>
                        </td>
                        <td className="col-span-2 py-2">
                           <span className="text-left text-md font-semibold text-gray-600  uppercase">Quantity</span>
                        </td>
                        <td className="col-span-2 py-2">
                           <span className="text-left text-md font-semibold text-gray-600  uppercase">Total</span>
                        </td>
                        <td className="col-span-2 py-2" />
                     </tr>
                  </thead>
                  <tbody>
                     {getToCart.data?.items?.map((item) => (
                        <tr className="grid grid-cols-12 items-center mb-2 pb-2">
                           <td className="col-span-10 md:col-span-6 md:order-0">
                              <div className="flex items-center gap-3 p-2">
                                 <img src={item.thumbnail} height={60} width={60} alt="listing" className="h-[60px] w-[60px] object-contain" crossOrigin="anonymous" />
                                 <div>
                                    <Link href={`/products/${item.productId}`} className="text-sm text-start block font-semibold mb-1 hover:underline">
                                       {item?.name}
                                    </Link>
                                    <span className="block text-sm font-semibold">₹{formatNumber(item.priceInclTax)}</span>
                                 </div>
                              </div>
                           </td>
                           <td className="col-span-6 md:col-span-2 order-3 md:order-1">
                              <QuantityAction productId={item.itemId} qty={item.qty} />
                           </td>
                           <td className="col-span-6 md:col-span-2 order-2 md:order-2">
                              <span className="text-md font-semibold">₹{formatNumber(item.lineTotal)}</span>
                           </td>
                           <td className="col-span-2 order-1 md:order-3">
                              <Button2 variant="text" size="icon" accent="error" loading={removeToCart.isLoading && cardActionId === item.itemId} onClick={() => onRemoveToCart(item.itemId)}>
                                 <FaTrash />
                              </Button2>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            ) : (
               <NoData
                  className="h-[40vh]"
                  iconHeight={150}
                  iconWidth={150}
                  description="Your cart is empty!"
                  action={
                     <div className="mt-2 text-center">
                        <Button2 variant="outline" size="sm" href="/" accent="primary" replace>
                           Continue Shopping <FaArrowRight />
                        </Button2>
                     </div>
                  }
               />
            )}
         </Card>
      </LoadingWrapper>
   );
}
