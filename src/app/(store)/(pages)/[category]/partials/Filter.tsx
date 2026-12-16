"use client";
import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Card, OffCanvas } from "@/shared/components";
import React, { useRef } from "react";
import { useFilterProduct } from "../context";
import { Button2 } from "@/shared/ui";
import { useMediaQuery } from "@/shared/hooks";
import PriceSlider from "./PriceSilder";

export default function Filter() {
   const { getCategoryBySlug } = useAppSelector((state) => state.store.category);
   const { getProducts } = useAppSelector((state) => state.store.product);
   const { onChangeArray, getSelectedAttribute, offCanvasRef, resetFilter, priceSliderRef } = useFilterProduct();
   const attributes = getCategoryBySlug.data?.categoryAttributes || [];
   const screen = useMediaQuery();

   return (
      <OffCanvas isFragment={screen.md} ref={offCanvasRef} direction="bottom" height="60vh" className="rounded-t-2xl">
         <aside className="md:w-[270px] p-3 md:p-0">
            <div className="flex items-center justify-between border-b border-gray-200 py-2">
               <span className="text-md font-semibold">SHOP BY</span>
               <Button2 //
                  variant="link"
                  accent="error"
                  className="uppercase"
                  size="sm"
                  onClick={resetFilter}>
                  Clear
               </Button2>
            </div>
            <div className="h-fit">
               {Boolean(getProducts?.priceRange?.maxPrice && getProducts?.priceRange?.minPrice) && (
                  <Card heading="Price" className="p-3 shadow-none border border-gray-200 mt-3">
                     <PriceSlider //
                        ref={priceSliderRef}
                        minPrice={Number(getProducts?.priceRange?.minPrice)}
                        maxPrice={Number(getProducts?.priceRange?.maxPrice)}
                     />
                  </Card>
               )}
               {attributes?.map((attr) => {
                  const selected = getSelectedAttribute(attr?.attributeCode);
                  return (
                     <Card heading={attr?.attributeName} className="p-3 shadow-none border border-gray-200 mt-3">
                        <div className="flex flex-col gap-1">
                           {attr?.options?.map((option) => (
                              <label htmlFor={option?.optionText} className="flex items-center gap-2 cursor-pointer">
                                 <input //
                                    type="checkbox"
                                    id={option?.optionText}
                                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    name={attr.attributeCode}
                                    value={option?.optionText}
                                    onChange={(e) => {
                                       const { name: attribute, value, checked } = e.target;
                                       onChangeArray({ attribute, value, checked });
                                    }}
                                    checked={selected.includes(option.optionText)}
                                 />
                                 <span>{option?.optionText}</span>
                              </label>
                           ))}
                        </div>
                     </Card>
                  );
               })}
            </div>
         </aside>
      </OffCanvas>
   );
}
