"use client";
import React from "react";
import { Loading, PageHeader } from "@/shared/components";
import useSingleAttributesController from "./single-attributes.controller";
import AttributeForm from "../partials/AttributeForm";

export default function SingleAttributesView({ id }: { id: string }) {
   const ctrl = useSingleAttributesController({ id });

   if (ctrl.isFetching && ctrl.isEdit) {
      return <Loading className="h-[70vh] text-3xl" />;
   }

   const attribute = ctrl.getSingleAttribute.data;
   return (
      <div className="p-7">
         <PageHeader //
            backLink="/admin/attributes"
            heading={ctrl.isEdit ? `Editing  ${ctrl?.getSingleAttribute.data?.attributeName}` : "Create a new attribute"}
         />
         <AttributeForm //
            onSubmit={ctrl.isEdit ? ctrl.onUpdateSubmit : ctrl.onCreateSubmit}
            patchValues={ctrl.isEdit && attribute ? attribute : undefined}
            loading={ctrl.updateAttribute.isLoading || ctrl.createAttribute.isLoading}
         />
      </div>
   );
}
