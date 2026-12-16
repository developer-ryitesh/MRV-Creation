import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Card } from "@/shared/components";
import { formatNumber, truncate } from "@/shared/pipes";
import { Button2 } from "@/shared/ui";
import Link from "next/link";
import React from "react";
import { BsCartPlusFill } from "react-icons/bs";
import { AddToCartDTO } from "../dtos/cart.dto";
import { FaArrowRight } from "react-icons/fa";
import { cartActions, cartService } from "../services/cart.service";
import { useRouter } from "next/navigation";

type Props = {
   data: {
      productId: string;
      image: string;
      name: string;
      description: string;
      price: number;
      priceInclTax: number;
   };
};

export default function ProductCard({ data }: Props) {
   const { getToCart, addToCart, cardActionId } = useAppSelector((state) => state.store.cart);
   const dispatch = useAppDispatch();
   const router = useRouter();
   const goToCart = () => {
      router.push("/cart");
   };

   const onAddToCart = async (body: AddToCartDTO) => {
      try {
         const data = await dispatch(
            cartService.addToCart.api({
               productId: body.productId,
               qty: body.qty,
            })
         ).unwrap();
         dispatch(cartActions.setCart(data.data));
      } catch (error) {
         return;
      }
   };

   return (
      <Card className="shadow-none border border-gray-200 overflow-hidden min-h-[300px] sm:min-h-full" data-theme-product-card>
         <Link href={`/products/${data?.productId}`}>
            <img
               crossOrigin="anonymous"
               src={data?.image || "https://blocks.astratic.com/img/general-img-landscape.png"}
               alt="image"
               height={180}
               width={180}
               className="mx-auto block w-full h-[130px] md:h-[180px] object-contain p-3"
            />
         </Link>
         <div className="p-3">
            <Link data-tooltip={data?.name} href={`/products/${data?.productId}`} className="font-semibold text-sm hover:underline" data-theme-product-card-heading>
               {truncate(data?.name || "-", 20)}
            </Link>
            <p className="text-xs text-gray-400">{truncate(data?.description || "-", 20)}</p>
            <span className="text-xl font-medium block mb-2">₹ {formatNumber(data?.priceInclTax)}</span>
            {getToCart.data?.items?.some((_) => _.productId == data.productId) ? (
               <Button2 size="sm" variant="default" className="w-full" onClick={goToCart} data-theme-product-card-button>
                  Go to cart <FaArrowRight />
               </Button2>
            ) : (
               <Button2
                  size="sm"
                  variant="outline"
                  className="w-full"
                  loading={addToCart.isLoading && cardActionId === data.productId}
                  onClick={() => onAddToCart({ productId: data.productId, qty: 1 })}
                  data-theme-product-card-button>
                  <BsCartPlusFill /> Add to cart
               </Button2>
            )}
         </div>
      </Card>
   );
}
