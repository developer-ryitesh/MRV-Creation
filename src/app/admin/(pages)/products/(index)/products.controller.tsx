import { useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/shared/hooks";
import { useEffect } from "react";
import { useClearFilters } from "@/shared/hooks/useClearFilters";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminProductService } from "@/app/admin/services/admin-product.service";

export default function useProductsController() {
   const { getProducts, deleteProduct, updateStatusProduct } = useAppSelector((state) => state.admin.product);
   const dispatch = useAppDispatch();
   const router = useRouter();
   const searchParams = useSearchParams();
   const debounce = useDebounce({
      time: 1000,
      callback(value) {
         dispatch(adminProductService.getProducts.api(`search=${value}`));
      },
   });

   const setParam = (queryObj: any) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const key in queryObj) {
         params.set(key, queryObj[key]);
      }
      router.push("?" + params.toString());
   };

   // Clear all filters, search, sort, and selected items

   const clearAll = useClearFilters({
      debounce,
      fetchAction: adminProductService.getProducts.api,
      basePath: "/admin/products",
      dispatch,
   });

   const onDeleteProduct = async (ids: string[]) => {
      await dispatch(adminProductService.deleteProduct.api(ids));
   };

   const onUpdateStatusProduct = async (ids: string[], status: boolean) => {
      await dispatch(adminProductService.updateStatusProduct.api({ status, ids }));
   };

   useEffect(() => {
      dispatch(adminProductService.getProducts.api(searchParams.toString()));
      return () => {};
   }, [searchParams]);

   return { setParam, getProducts, onDeleteProduct, deleteProduct, onUpdateStatusProduct, updateStatusProduct, debounce, clearAll };
}
