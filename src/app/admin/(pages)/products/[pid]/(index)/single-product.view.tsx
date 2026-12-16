"use client";
import React from "react";

import { Loading, PageHeader } from "@/shared/components";
import ProductForm from "../../partials/ProductForm";
import singleProductController from "./single-product.controller";

export default function SingleProductView({ pid }: { pid: string }) {
   const ctrl = singleProductController({ pid });

   if (ctrl.singleProduct.isLoading && ctrl.isEdit) {
      return <Loading className="h-[200px]" />;
   }

   const product = ctrl.singleProduct.data;

   return (
      <>
         <div className="p-7">
            <PageHeader //
               backLink="/admin/products"
               heading={ctrl.isEdit ? `Editing ${ctrl.singleProduct.data?.productDescription?.name}` : "Create a new product"}
            />

            <ProductForm //
               onSubmit={ctrl.isEdit ? ctrl.onUpdateSubmit : ctrl.onCreateSubmit}
               patchValues={ctrl.isEdit && product ? product : undefined}
               loading={ctrl.updateProduct.isLoading || ctrl.createProduct.isLoading}
            />
         </div>
      </>
   );
}
