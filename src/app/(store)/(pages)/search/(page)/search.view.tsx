"use client";
import React from "react";
import { FiSearch } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

import { redirect } from "next/navigation";
import useSearchController from "./search.controller";
import { productsService } from "@/app/(store)/services/products.service";
import { Card, LoadingWrapper, NoData } from "@/shared/components";
import SearchLoading from "../partials/SearchLoading";
import { formatNumber } from "@/shared/pipes";

type Props = {
   onClose?: () => void;
};
export default function SearchView({ onClose }: Props) {
   const ctrl = useSearchController();

   return (
      <div className="w-full relative">
         <div className="flex items-center gap-3 bg-[#f1f2f3] px-3 rounded-[4px]">
            <FiSearch />
            <input
               type="text"
               value={ctrl.search}
               placeholder="Search"
               className="px-1 text-[14px] placeholder:text-[14px] w-full py-3 outline-none"
               onChange={(e) => {
                  ctrl.setShow(true);
                  ctrl.dispatch(productsService.getProducts.api(`?search=${ctrl.search}`));
                  ctrl.setSearch(e.target.value);
               }}
            />
         </div>
         {/* result container */}

         {ctrl.search && ctrl.show && (
            <div className="bg-white p-5 absolute w-full mt-4 rounded-[4px]">
               {/* result */}
               <>
                  <h3 className="text-[26px]">Results for {ctrl.search}</h3>
                  <LoadingWrapper //
                     isLoading={ctrl.getProducts.loading}
                     template={<SearchLoading />}>
                     {ctrl.getProducts?.data?.length ? (
                        <React.Fragment>
                           <span className="text-[14px] uppercase block my-2">Products</span>
                           <div className="h-[350px] overflow-y-auto">
                              {ctrl.getProducts?.data?.map((elem) => {
                                 return (
                                    <Card
                                       className="p-3 border-0 hover:bg-gray-100 cursor-pointer"
                                       key={elem.id}
                                       onClick={() => {
                                          onClose?.();
                                          redirect(`/products/${elem.id}`), ctrl.setSearch("");
                                       }}>
                                       <div className="flex items-center gap-5">
                                          <span className="w-[70px] aspect-square overflow-hidden">
                                             <img
                                                src={elem.productImages?.[0]?.thumbImage || "https://blocks.astratic.com/img/general-img-landscape.png"}
                                                crossOrigin="anonymous"
                                                className="w-full h-full object-cover"
                                             />
                                          </span>
                                          <div>
                                             <span className="text-[14px] font-semibold">{elem.productDescription.name}</span>
                                             <span className="text-[14px] block text-gray-500">{elem.productDescription.metaDescription}</span>
                                             <span className="text-[14px] block">
                                                ₹{formatNumber(elem.priceInclTax)}
                                             </span>
                                          </div>
                                       </div>
                                    </Card>
                                 );
                              })}
                           </div>
                        </React.Fragment>
                     ) : (
                        <NoData //
                           description="TRY OTHER RESOURCES"
                           iconHeight={100}
                           iconWidth={100}
                           className="h-44"
                        />
                     )}
                  </LoadingWrapper>
               </>
            </div>
         )}
      </div>
   );
}
