"use client";
import { productsService } from "@/app/(store)/services/products.service";
import { IProduct } from "@/app/(store)/types/product.type";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Button2 } from "@/shared/ui";
import React, { useEffect } from "react";

export default function Variants({ product }: { product: IProduct }) {
   const { getVarients } = useAppSelector((state) => state.store.product);
   const dispatch = useAppDispatch();

   useEffect(() => {
      if (product.id) {
         dispatch(productsService.getVarients.api(product.id));
      }
      return () => {};
   }, [product.id]);

   if (getVarients.loading) {
      return "...";
   }

   const grouped = Object.values(
      getVarients.data
         ?.flatMap((v) => v.ProductAttributeValueIndex)
         .reduce((acc: Record<string, any>, item: any) => {
            const id = item.attributeId;

            acc[id] ??= {
               attributeId: id,
               attributeName: item.attribute.attributeName,
               sortOrder: item.attribute.sortOrder,
               options: new Map(),
            };

            acc[id].options.set(item.optionId, {
               optionId: item.optionId,
               optionText: item.optionText,
               productId: item?.productId,
            });

            return acc;
         }, {}) || {},
   )
      .map((g) => ({ ...g, options: [...g.options.values()] }))
      .sort((a, b) => a.sortOrder - b.sortOrder);

   return (
      <div className="">
         {grouped.map((attr: any) => (
            <>
               <span className="uppercase text-sm font-semibold mb-2">{attr?.attributeName}</span>
               <div className="flex gap-2">
                  {attr.options.map((option: any) => (
                     <Button2 size="sm" accent="done" variant={product.id === option?.productId ? "default" : "outline"} href={`/products/${option?.productId}`} className="px-4">
                        <p>{option?.optionText}</p>
                     </Button2>
                  ))}
               </div>
            </>
         ))}
      </div>
   );
}
