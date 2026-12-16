"use client";
import React from "react";

import { Loading, PageHeader } from "@/shared/components";
import useEditCategoryController from "./edit-category.controller";
import CategoryForm from "../../partials/CategoryForm";

export default function CategoryEditView({id}:{id:string}) {
   const ctrl = useEditCategoryController({id});
   if (ctrl.singleCategory.isLoading && ctrl.isEdit ) {
      return <Loading className="h-[70vh] text-3xl" />;
   }
   const category = ctrl.updateCategory.isLoading
   return (
      <div className="p-7">
         <PageHeader //
            backLink="/admin/categories"
            heading={ctrl.isEdit?`Editing  ${ctrl?.singleCategory.data?.CategoryDescription?.name}`:"Create a new category"}
         />
         <CategoryForm //
            onSubmit={ctrl.isEdit?ctrl.onUpdateSubmit:ctrl.onCreateSubmit}
            submitting={ctrl.isEdit?ctrl.updateCategory.isLoading:undefined}
            patchValues={ctrl.isEdit?ctrl.singleCategory.data:undefined}
         />
      </div>
   );
}
