"use client";
import { Container } from "@/app/(store)/components/Container";
import { LoadingWrapper, NotFound } from "@/shared/components";
import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import Filter from "../partials/Filter";
import { categoryService } from "../../../services/category.service";
import ProductList from "../partials/ProductList";
import { FilterProductProvider } from "../context";
import ProductHeader from "../partials/ProductHeader";
import ProductPagination from "../partials/ProductPagination";
import { CategoryLoading } from "../partials/Loading";


export default function CollectionView({ category }: { category: string }) {
   const { getCategoryBySlug } = useAppSelector((state) => state.store.category);
   const dispatch = useAppDispatch();

   const onGetCategoryBySlug = async (slug: string) => {
      try {
         await dispatch(categoryService.getCategoryBySlug.api(slug)).unwrap();
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (category) onGetCategoryBySlug(category);
      return () => {};
   }, [category]);

   return (
      <LoadingWrapper isLoading={getCategoryBySlug.loading} template={<CategoryLoading />}>
         {getCategoryBySlug.data ? (
            <FilterProductProvider>
               <Container className="flex flex-col md:flex-row gap-6">
                  <Filter />
                  <section className="w-full min-h-[80vh]">
                     <ProductHeader />
                     <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3  mt-3">
                        <ProductList categoryId={getCategoryBySlug.data.id} />
                     </div>
                     <ProductPagination />
                  </section>
               </Container>
            </FilterProductProvider>
         ) : (
            <NotFound />
         )}
      </LoadingWrapper>
   );
}
