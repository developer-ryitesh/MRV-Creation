"use client";
import { IProduct } from "@/app/(store)/types/product.type";
import { SliderGallary } from "@/shared/components";
import React from "react";

type Props = {
   product: IProduct;
};
export default function ProductGallary({ product }: Props) {
   return (
      <SliderGallary
         showNav={false}
         showPlayButton={false}
         showFullscreenButton={false}
         items={product?.productImages?.map((elem) => ({
            ...elem,
            original: elem.originImage,
            thumbnail: elem.thumbImage,
         }))}
         renderItem={(item) => (
            <div className="w-full max-w-[350px] mx-auto aspect-square overflow-hidden rounded border border-gray-200 p-3">
               <img crossOrigin="anonymous" src={item.original} alt="product image" className="w-full h-full object-contain" />
            </div>
         )}
         renderThumbInner={(item) => <img crossOrigin="anonymous" src={item?.thumbnail} alt="product image" className="w-full h-full object-contain" />}
      />
   );
}
