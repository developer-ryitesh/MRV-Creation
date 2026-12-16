"use client";

import { useParams } from "next/navigation";
import useCreateWidgetController from "./collection-products.controller";
import { PageHeader } from "@/shared/components";
import CollectionWidgetForm from "../../../../partials/CollectionProductForm";


export default function CollectionProductsView() {
   const ctrl = useCreateWidgetController();

   return (
      <>
         <PageHeader
            backLink="/admin/widgets"
            heading={'widget setting'}
         />
         <CollectionWidgetForm onSubmit={ctrl.onSubmit}
            loading={ctrl.isCreating} />
      </>
   );
}
