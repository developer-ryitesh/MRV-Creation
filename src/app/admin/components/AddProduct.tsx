"use client";
import { useAppSelector, useAppDispatch } from "@/libs/redux/hooks/hooks.redux";
import { adminCategoryService } from "@/app/admin/services/admin-category.service";
import { adminCollectionService } from "@/app/admin/services/admin-collection.service";
import {  LoadingWrapper, Pagination, Skeleton } from "@/shared/components";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDebounce } from "@/shared/hooks";

type AddProductProps = {
   keyName: "categories" | "collections" | "attribute_groups" | "sku";
};

export default function AddProduct({ keyName }: AddProductProps) {
   const [currPage, setCurrPage] = useState(1);
   const { searchKey, onSearchChange } = useDebounce({
      callback: () => {
         if (keyName === "collections") {
            setCurrPage(1);
            dispatch(adminCollectionService.fetchCollectionProduct.api({ categoryId: String(id), page: Number(currPage), search: searchKey }));
         }
         if (keyName === "categories") {
            setCurrPage(1);
            dispatch(adminCategoryService.fetchCategoryProduct.api({ categoryId: String(id), page: String(currPage), search:searchKey }));
         }
      },
      time: 1000,
   });

   //dispatch
   const dispatch = useAppDispatch();
   let values = useAppSelector((state) => state.admin.category.fetchCategoryProduct);
   let id = useAppSelector((state) => state.admin.category.singleCategory.data?.id);
   if (keyName === "collections") {
      values = useAppSelector((state) => state.admin.collection.getCollectionProduct);
      id = useAppSelector((state) => state.admin.collection.getSingleCollection.data?.id);
   }

   // function to handle the remove product from the category
   const handleRemoveProduct = (productId: string) => {
      if (keyName === "collections") {
         dispatch(adminCollectionService.removeProductFromCollections.api({ collectionId: id || "", productId: productId }));
         dispatch(adminCollectionService.fetchCollectionProduct.api({ categoryId: String(id), page: currPage }));
      }
      if (keyName === "categories") {
         dispatch(adminCategoryService.removeProductFromCategory.api({ categoryId: id || "", productId: productId }));
         dispatch(adminCategoryService.fetchCategoryProduct.api({ categoryId: String(id), page: currPage.toString() }));
      }
   };
   useEffect(() => {
      if (keyName === "collections") {
         dispatch(adminCollectionService.fetchCollectionProduct.api({ categoryId: String(id), page: Number(1) }));
         return;
      }
      if (keyName === "categories") {
         dispatch(adminCategoryService.fetchCategoryProduct.api({ categoryId: String(id), page: String(1) }));
      }
   }, []);
   return (
      <>
         <div>
            <input type="text" className="border w-full border-gray-400 p-2 rounded-sm placeholder:text-[14px]" placeholder="Search Products" value={searchKey} onChange={onSearchChange} />
         </div>
         <div>
            {/* <TextField placeholder="Search Products" type="text" /> */}
            {/* <div className="flex items-center justify-between mt-3">
               <span className="text-gray-800 text-[14px]">
                 Products: <i>{values.data?.length}</i>
                 <br/>
                  Total Pages:  <i>{values.totalPages}</i>
               </span>
               <div className="flex gap-2">
                  <button type="button" className="text-[14px] text-blue-600 cursor-pointer" onClick={handlePrev}>
                     Previous
                  </button>
                  <button type="button" className="text-[14px] text-blue-600 cursor-pointer" onClick={handleNext}>
                     Next
                  </button>
               </div>
            </div> */}

            <LoadingWrapper
               isLoading={values.isLoading}
               template={
                  <div className="h-[50vh]">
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
               {values.data?.length > 0 ? (
                  values.data?.map((product) => {
                     return (
                        <div key={`add-product-${product.id}`} className="flex items-center justify-between py-2 border-b border-gray-300">
                           <div className="flex items-center gap-3">
                              <div className="border border-[#e1e3e5] rounded-[3px] w-[60px] p-1">
                                 <img
                                    src={product?.product?.productImages?.[0]?.originImage || "/fallback.png"}
                                    alt={product?.product?.productDescription?.name || "Product image"}
                                    width={50}
                                    height={50}
                                    className="rounded-sm aspect-square"
                                 />
                              </div>
                              <Link href={`/admin/products/${product.id}`} className="text-[14px] font-semibold hover:underline">
                                 {product?.product?.productDescription?.name}
                              </Link>
                           </div>
                           <button type="button" className="text-[14px] text-red-500 cursor-pointer" onClick={() => handleRemoveProduct(product.product.id)}>
                              Remove
                           </button>
                        </div>
                     );
                  })
               ) : (
                  <p className="text-sm text-gray-500 mt-3">No products added yet.</p>
               )}
            </LoadingWrapper>

            {/* {[1, 2, 3, 4, 5].map((_, idx) => (
               <div key={`add-product-${idx}`} className="flex items-center justify-between py-2 border-b border-gray-300">
                  <div className="flex items-center gap-3">
                     <div className="border border-[#e1e3e5] rounded-[3px] w-[60px] p-1">
                        <img src="http://admin.mrvcreations.in/assets/catalog/5955/1162/acceseries39-thumb.png" alt="img" className="w-full p-[2px]" />
                     </div>
                     <Link href={`/admin/products/1`} className="text-[14px] font-semibold hover:underline">
                        Laddu Gopal Jewelry Set
                     </Link>
                  </div>
                  <button type="button" className="text-[14px] text-red-500 cursor-pointer">
                     Remove
                  </button>
               </div>
            ))} */}
         </div>
         <Pagination
            currentPage={currPage}
            totalPages={values.totalPages}
            hideLimit
            limit={5}
            onPageChange={(page) => {
               setCurrPage(page.page);
               if (keyName === "collections") {
                  dispatch(adminCollectionService.fetchCollectionProduct.api({ categoryId: String(id), page: Number(page.page) }));
                  return;
               }
               if (keyName === "categories") {
                  dispatch(adminCategoryService.fetchCategoryProduct.api({ categoryId: String(id), page: String(page.page) ,search:""}));
               }
            }}
         />
      </>
   );
}
