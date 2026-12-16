import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminCategoryService } from "@/app/admin/services/admin-category.service";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function useEditCategoryController({id}:{id:string}) {
   const router = useRouter();
   const dispatch = useAppDispatch();
   const { singleCategory, updateCategory , createCategory } = useAppSelector((state) => state.admin.category);
   const isEdit = id !== "new" 

   const onUpdateSubmit = async (body: any) => {
      try {
         const category = singleCategory.data;
         body.id = category?.id;
         body.categoryDescription = {
            ...body.categoryDescription,
            id: category?.CategoryDescription?.id,
         };
         await dispatch(adminCategoryService.updateCategory.api(body));
         router.replace("/admin/categories");
      } catch (error) {
         return;
      }
   };

    const onCreateSubmit = async (body: any) => {
      try {
         await dispatch(adminCategoryService.createCategory.api(body));
         router.replace("/admin/categories");
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (id) {
         dispatch(adminCategoryService.singleCategory.api(id));
      }
      return () => {};
   }, [id]);

   return {
      onCreateSubmit,
      onUpdateSubmit,
      updateCategory,
      singleCategory,
      createCategory,
      isEdit,
   };
}
