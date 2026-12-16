import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminCategoryService } from "@/app/admin/services/admin-category.service";
import { useDebounce } from "@/shared/hooks";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useClearFilters } from "@/shared/hooks/useClearFilters";

export default function useCategoriesController() {
   const { fetchCategories, deleteMultipleCategory, createCategoryProduct } = useAppSelector((state) => state.admin.category);
   const debounce = useDebounce({
      time: 1000,
      callback(value) {
         dispatch(adminCategoryService.fetchCategories.api(`search=${value}`));
      },
   });

   const dispatch = useAppDispatch();
   const searchParams = useSearchParams();
   const router = useRouter();
   /* event  handlers here */
   const setParam = (queryObj: any) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const key in queryObj) {
         params.set(key, queryObj[key]);
      }
      router.push("?" + params.toString());
   };
   const onSeleteMultipleCategory = (ids: string[]) => {
      dispatch(adminCategoryService.deleteMultipleCategory.api(ids));
   };

   const getBreadcrumbs = (categoryId: string, categories: any[]) => {
      const trail = [];
      let current = categories.find((cat) => cat?.id === categoryId);

      while (current) {
         trail.unshift(current?.CategoryDescription?.name || "Unnamed");
         current = current?.parentId ? categories?.find((cat) => cat?.id === current?.parentId) : null;
      }

      return trail.join(" > ");
   };

   useEffect(() => {
      dispatch(adminCategoryService.fetchCategories.api(searchParams.toString()));
      return () => {};
   }, [searchParams]);

   const clearAll = useClearFilters({
      debounce,
      fetchAction: adminCategoryService.fetchCategories.api,
      basePath: "/admin/categories",
      dispatch,
   });

   const SelectCategory = (categoryId: string) => {
      // @ts-ignore
      dispatch(adminCategoryService.fetchCategoryProduct.api(categoryId));
   };

   const onSubmitCategoryProduct = async (body: { categoryId: string; productId: string }) => {
      try {
         await dispatch(adminCategoryService.createCategoryProduct.api(body));
         // Optionally refetch categories or navigate
         dispatch(adminCategoryService.fetchCategories.api(""));
         router.replace("/admin/categories");
      } catch (error) {
         console.error("Failed to assign product to category", error);
      }
   };

   return {
      fetchCategories,
      SelectCategory,
      onSeleteMultipleCategory,
      deleteMultipleCategory,
      isCreatingCategoryProduct: createCategoryProduct.isLoading,
      onSubmitCategoryProduct,
      getBreadcrumbs,
      setParam,
      debounce,
      clearAll,
   };
}
