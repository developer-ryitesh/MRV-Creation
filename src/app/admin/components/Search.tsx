"use client";
import React, { useState, useEffect, useRef } from "react";
import { FiSearch } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { searchAdminNavbar } from "@/app/admin/services/admin-search.service";
import { useDebounce } from "@/shared/hooks";
import { redirect } from "next/navigation";

export default function Search() {
   const dispatch = useAppDispatch();
   const { SearchProduct } = useAppSelector((state) => state.admin.search);
   const [show, setShow] = useState(true);
   const [search, setSearch] = useState("");
   const wrapperRef = useRef<any>(null);

   useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
         if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
            setShow(false);
         }
      }
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
         document.removeEventListener("mousedown", handleClickOutside);
      };
   }, []);

   return (
      <div ref={wrapperRef} className="w-full md:w-[500px] lg:w-[552px] relative">
         <div className="flex items-center gap-3 bg-[#f1f2f3] px-3 rounded-[4px]">
            <FiSearch />
            <input
               type="text"
               value={search}
               placeholder="Search"
               className="px-1 text-[14px] placeholder:text-[14px] w-full py-2 outline-none"
               onChange={(e) => {
                  setShow(true);
                  dispatch(searchAdminNavbar.search.api(e.target.value));
                  setSearch(e.target.value);
               }}
            />
         </div>
         {/* result container */}
         {search && show && (
            <div className="bg-[#202123] p-[20px] absolute w-full md:w-[500px] lg:w-[552px] mt-4 rounded-[4px]">
               {/* result */}
               <div className="h-[250px] overflow-y-auto text-[#999fa4]">
                  {/* loading... */}
                  {SearchProduct.isLoading && (
                     <div className="py-6">
                        <AiOutlineLoading3Quarters size={30} color="#999fa4" className="spin mx-auto" />
                     </div>
                  )}

                  {/* search txt */}
                  <h3 className="text-white text-[26px]">Results for {search}</h3>
                  {/* not found */}
                  <span className="text-[14px] uppercase text-center block">TRY OTHER RESOURCES</span>
                  {/* result */}
                  <div className="text-[#999fa4]">
                     <span className="text-[14px] uppercase block my-2">Products</span>
                     <ul>
                        {SearchProduct &&
                           SearchProduct?.Products?.map((elem) => {
                              return (
                                 <li
                                    className="px-3 py-[3px] hover:bg-[#2f3133] rounded-sm cursor-pointer mt-1"
                                    key={elem.id}
                                    onClick={() => {
                                       redirect(`/admin/products/${elem.id}`), setSearch("");
                                    }}>
                                    <span className="text-[14px] font-semibold">{elem.productDescription.name}</span>
                                    <span className="text-[14px] block">{elem.productDescription.metaDescription}</span>
                                    <span className="text-[14px] block">{elem.price}</span>
                                 </li>
                              );
                           })}
                     </ul>
                  </div>
               </div>
            </div>
         )}
      </div>
   );
}
