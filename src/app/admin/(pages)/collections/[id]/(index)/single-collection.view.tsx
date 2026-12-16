"use client";
import React from "react";
import { Loading, PageHeader } from "@/shared/components";
import CollectionForm from "../../partials/CollectionForm";
import useSingleCollectionsController from "./single-collections.controller";

export default function CollectionSingleView({ id }: { id: string }) {
   const ctrl = useSingleCollectionsController({ id });
   if (ctrl.getSingleCollection.isLoading && ctrl.isEdit) {
      return <Loading className="h-[70vh] text-3xl" />;
   }
   const collection =  ctrl.getSingleCollection.data

   return (
      <div className="py-7 px-4 w-full md:w-[70%] mx-auto">
         <PageHeader //
            backLink="/admin/collections"
            heading={ctrl.isEdit ? `Editing  ${ctrl?.getSingleCollection.data?.name}` : "Create a new collectiont"}
         />
         <CollectionForm //
            onSubmit={ctrl.isEdit ? ctrl.onUpdateSubmit : ctrl.onCreateSubmit}
            patchValues={ctrl.isEdit && collection ? collection : undefined}
            loading={ctrl.updateCollection.isLoading || ctrl.createCollection.isLoading}
         />
      </div>
   );
}
