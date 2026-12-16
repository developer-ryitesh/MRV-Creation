"use client";
import { Modal } from "@/shared/components";
import React, { useMemo, useRef } from "react";
import { FaCheck } from "react-icons/fa";
import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";
import useProductsController from "../(pages)/products/(index)/products.controller";
import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import useCategoriesController from "../(pages)/categories/(index)/categories.controller";

type selected = {
   id: string;
   name: string;
   value: string;
};

type Props = {
   keyName: "categories" | "collections" | "attribute_groups" | "sku";
   setValue: (value: any[]) => void;
   title: string;
   categoryId: string; // ✅ added dynamic categoryId
   multiple?: boolean;
   selected?: selected[];
   onlyTitle?: boolean;
   disabled?: boolean;
   handleAddProductToCollection?: (collectionId: string, productId: string) => Promise<void>;
};

export default function SelectKeyAttributes({ keyName, setValue, multiple, title, onlyTitle, selected, disabled, categoryId, handleAddProductToCollection }: Props) {
   const { onSubmitCategoryProduct } = useCategoriesController();
   const modalRef = useRef<any>(null);
   const ctrl = useProductsController();
   const productListing = ctrl.getProducts.data || [];
   let values = useAppSelector((state) => state.admin.category.fetchCategoryProduct);
   if (keyName === "collections") {
      values = useAppSelector((state) => state.admin.collection.getCollectionProduct);
   }

   const list = useMemo(() => {
      if (!productListing || !Array.isArray(productListing)) return [];
      return productListing.map((item: any) => ({
         id: item.id,
         name: item.productDescription?.name || "Unnamed Product",
         value: item.productDescription?.urlKey || item.id,
      }));
   }, [productListing]);

   return (
      <div>
         {onlyTitle ? (
            <button type="button" className="text-sm text-blue-500 hover:underline cursor-pointer disabled:text-gray-500" onClick={() => modalRef.current.setIsOpen(true)} disabled={disabled}>
               {title}
            </button>
         ) : (
            <React.Fragment>
               {values?.data.length ? (
                  <button type="button" className="text-sm text-blue-500 hover:underline cursor-pointer disabled:text-gray-500" onClick={() => modalRef.current.setIsOpen(true)} disabled={disabled}>
                     {`'${values?.data[0]?.productId}'${values?.data.length > 1 ? ` and ${values?.data.length - 1} more` : ""}`}
                  </button>
               ) : (
                  <button type="button" className="text-sm text-blue-500 hover:underline cursor-pointer disabled:text-gray-500" onClick={() => modalRef.current.setIsOpen(true)} disabled={disabled}>
                     {title}
                  </button>
               )}
            </React.Fragment>
         )}
         <Modal ref={modalRef} title="Select Products" size="lg" className="p-5">
            <div>
               <input
                  type="text"
                  className="border w-full border-gray-400 p-2 rounded-sm placeholder:text-[14px]"
                  placeholder="Search Products"
                  onChange={ctrl.debounce.onSearchChange}
                  value={ctrl.debounce.searchKey}
               />
            </div>
            {/* Product List */}
            <div className="mt-3">
               {list?.map((product, idx) => {
                  const isSelect = values?.data?.some((e) => (typeof e === "string" ? e === product?.id : e?.productId === product?.id));
                  if (!isSelect) {
                     return (
                        <React.Fragment key={`product-${idx}`}>
                           <div className="flex justify-between items-center py-3">
                              <span className="text-sm text-gray-500">{product.name}</span>
                              <button
                                 type="button"
                                 className={
                                    isSelect
                                       ? "py-3 px-7 bg-[#008060] border rounded-sm text-sm cursor-pointer font-semibold text-white"
                                       : "py-2 px-4 border-gray-600 border rounded-sm text-sm cursor-pointer font-semibold text-black"
                                 }
                                 onClick={async () => {
                                    if (isSelect) {
                                       // remove locally only
                                       setValue(values?.data.filter((item) => item?.productId !== product?.id));
                                    } else {
                                       // add locally
                                       if (multiple) {
                                          setValue([...values?.data, product]);
                                       } else {
                                          setValue([product]);
                                       }
                                       if (keyName === "categories") {
                                          await onSubmitCategoryProduct({
                                             categoryId,
                                             productId: product.id,
                                          });
                                       } else {
                                          if (handleAddProductToCollection) await handleAddProductToCollection(categoryId, product.id);
                                       }
                                    }
                                 }}>
                                 {isSelect ? <FaCheck /> : "Select"}
                              </button>
                           </div>
                           {Boolean(list.length - 1 > idx) && <hr className="border-b border-[#e1e3e5]" />}
                        </React.Fragment>
                     );
                  }
               })}
            </div>
            <div className="mt-4 flex items-center justify-between ">
               <div className="flex items-center gap-2">
                  <span className="text-[14px] text-gray-500">
                     {list.length} of {list.length}
                  </span>
                  <button type="button" className="border border-gray-500 text-gray-500 p-1 cursor-pointer">
                     <MdArrowBackIosNew size={12} />
                  </button>
                  <button type="button" className="border border-gray-500 text-gray-500 p-1 cursor-pointer">
                     <MdArrowForwardIos size={12} />
                  </button>
               </div>
               <button type="button" className="py-2 px-4 border-gray-600 border rounded-sm text-sm cursor-pointer font-semibold" onClick={() => modalRef.current.setIsOpen(false)}>
                  Close
               </button>
            </div>
         </Modal>
      </div>
   );
}
