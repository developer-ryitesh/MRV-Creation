"use client";
import ProductCard from "@/app/(store)/components/ProductCard";
import { productsService } from "@/app/(store)/services/products.service";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import React, { useEffect } from "react";
import { useFilterProduct } from "../context";
import { LoadingWrapper, NoData } from "@/shared/components";
import { ProductsLoading } from "./Loading";

export default function ProductList({ categoryId }: { categoryId: string }) {
   const dispatch = useAppDispatch();
   const { getProducts } = useAppSelector((state) => state.store.product);
   const { queryString } = useFilterProduct();

   const onGetProducts = async (id: string) => {
      try {
         const url = new URL(window.location.href);
         url.searchParams.append("categoryId", id);
         dispatch(productsService.getProducts.api(decodeURIComponent(url.search)));
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (categoryId) onGetProducts(categoryId);
      return () => {};
   }, [categoryId, queryString]);

   return (
      <LoadingWrapper isLoading={getProducts?.loading} template={<ProductsLoading />}>
         {getProducts?.data?.length ? (
            <React.Fragment>
               {getProducts?.data?.map((product) => (
                  <div key={product.id}>
                     <ProductCard
                        data={{
                           productId: product.id,
                           image: product?.productImages?.[0]?.listingImage,
                           name: product.productDescription?.name,
                           description: product.productDescription?.shortDescription,
                           price: product?.price,
                           priceInclTax: product?.priceInclTax,
                        }}
                     />
                  </div>
               ))}
            </React.Fragment>
         ) : (
            <div className="col-span-full">
               <NoData //
                  iconHeight={150}
                  iconWidth={150}
                  description="There is no product to display"
                  className="h-[65vh]"
               />
            </div>
         )}
      </LoadingWrapper>
   );
}
