"use client";
import { LoadingWrapper, Modal, Pagination, Skeleton } from "@/shared/components";
import React, { useEffect, useRef, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminCollectionService } from "../services/admin-collection.service";
import { useDebounce } from "@/shared/hooks";
import { adminCategoryService } from "../services/admin-category.service";
import { IProduct } from "../types/admin-product.type";

type Props = {
   keyName: "categories" | "collections" | "attribute_groups" | "sku";
   title: string;
   disabled?: boolean;
};
// TODO
export default function SelectProduct({ keyName, title, disabled }: Props) {
   const dispatch = useAppDispatch();
   const modalRef = useRef<any>(null);
   const [pages, setPage] = useState(1);
   const categoryState = useAppSelector((state) => state.admin.category);
   const collectionState = useAppSelector((state) => state.admin.collection);
   const id = 
   keyName === "collections"
    ? collectionState.getSingleCollection.data?.id
    : categoryState.singleCategory.data?.id

  const list =
   keyName === "collections"
      ? collectionState.getProductNotInCollection
      : categoryState.getProductNotInCategory;
   
   const { searchKey, onSearchChange } = useDebounce({
      callback: (value) => {
         setPage(1);
         if (keyName === "collections") {
            dispatch(adminCollectionService.getProductNotInCollection.api({ collectionId: id||"", page: pages.toString(), search: value }));
         }
         if (keyName === "categories") {
            dispatch(adminCategoryService.getProductNotInCategory.api({ categoryId: id||"", page: pages.toString(), search: value }));
         }
      },
      time: 1000,
   });

   let values = useAppSelector((state) => state.admin.category.fetchCategoryProduct);
   if (keyName === "collections") {
      values = useAppSelector((state) => state.admin.collection.getCollectionProduct);
   }

   useEffect(() => {
      if (keyName === "collections") {
         dispatch(adminCollectionService.getProductNotInCollection.api({ collectionId: id||"", page: "1" }));
      }
      if (keyName === "categories") {
         dispatch(adminCategoryService.getProductNotInCategory.api({ categoryId: id||"", page: "1" }));
      }
      
     
   }, []);


   return (
      <div>
         <button type="button" className="text-sm text-blue-500 hover:underline cursor-pointer disabled:text-gray-500" onClick={() => modalRef.current.setIsOpen(true)} disabled={disabled}>
            {title}
         </button>

         <Modal ref={modalRef} title="Select Products" size="lg" className="p-5">
            <div>
               <input type="text" className="border w-full border-gray-400 p-2 rounded-sm placeholder:text-[14px]" placeholder="Search Products" onChange={onSearchChange} value={searchKey} />
            </div>
            {/* Product List */}
            <LoadingWrapper
               isLoading={list.isLoading}
               template={
                  <div className="h-[40vh]">
                     {[1, 2, 3, 4, 5].map(() => (
                        <div className="flex gap-4 p-3">
                           <div>
                              <Skeleton className="h-[70px] w-[70px]" />
                           </div>
                           <div className="flex flex-col gap-2 w-full">
                              <Skeleton className="h-3 w-[50%]" />
                              <Skeleton className="h-3 w-[40%]" />
                              <Skeleton className="h-6 w-[10%]" />
                           </div>
                        </div>
                     ))}
                  </div>
               }>
               <div className="mt-3">
                  {list.data?.map((product: IProduct, idx: number) => {
                     const isSelect = values?.data?.some((e) => (typeof e === "string" ? e === product?.id : e?.productId === product?.id));
                     return (
                        <React.Fragment key={`product-${idx}`}>
                           <div className="flex justify-between items-center py-3">
                              <span>
                                 <img src={product.productImages?.[0]?.originImage} width={50} height={50} className=" aspect-square" />
                              </span>
                              <span className="text-sm text-gray-500">{product?.productDescription?.name}</span>
                              <button
                                 type="button"
                                 className={"py-2 px-4 border-gray-600 border rounded-sm text-sm cursor-pointer font-semibold text-black"}
                                 onClick={async () => {
                                    if (keyName === "categories") {

                                       dispatch(adminCategoryService.createCategoryProduct.api({categoryId:id||"",productId:product.id}));
                                       dispatch(adminCategoryService.fetchCategoryProduct.api({ categoryId: String(id), page: String(1) }));
                                       dispatch(adminCategoryService.getProductNotInCategory.api({ categoryId: id||"", page: pages.toString() }));

                                    } if(keyName === "collections") {
                                        dispatch(adminCollectionService.createCollectionProduct.api({ collectionId: id||"", productId: product.id }));
                                       dispatch(adminCollectionService.fetchCollectionProduct.api({ categoryId: String(id), page: Number(1) }));
                                       dispatch(adminCollectionService.getProductNotInCollection.api({ collectionId: id||"", page: pages.toString() }));
                                    }
                                 }}>
                                 {isSelect ? <FaCheck /> : "Select"}
                              </button>
                           </div>
                           {Boolean(list.data.length - 1 > idx) && <hr className="border-b border-[#e1e3e5]" />}
                        </React.Fragment>
                     );
                  })}
               </div>
            </LoadingWrapper>
            <div className="mt-4 flex items-end justify-end pb-3 ">
               <button type="button" className="py-2 px-4 i border-gray-600 border rounded-sm text-sm cursor-pointer font-semibold" onClick={() => modalRef.current.setIsOpen(false)}>
                  Close
               </button>
            </div>
            <Pagination
               currentPage={pages}
               totalPages={list?.totalPages}
               hideLimit
               limit={5}
               onPageChange={(page) => {
                  setPage(page.page);
                  if (keyName === "collections") {
                     dispatch(adminCollectionService.getProductNotInCollection.api({ collectionId: id||"", page: page.page.toString(), search: "" }));
                  }
                  if (keyName === "categories") {
                     dispatch(adminCategoryService.getProductNotInCategory.api({ categoryId: id||"", page: page.page }));
                  }
               }}
            />
         </Modal>
      </div>
   );
}
