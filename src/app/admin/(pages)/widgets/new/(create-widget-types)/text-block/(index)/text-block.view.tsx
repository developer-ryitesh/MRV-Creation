"use client";
import { PageHeader } from "@/shared/components";
import useCreateWidgetController from "./text-block.controller";
import TextBlockWidgetForm from "../../../../partials/TextBlockForm";

export default function TextBlockView() {
   const ctrl = useCreateWidgetController();
   return (
      <>
         <PageHeader
            backLink="/admin/widgets"
            heading={'widget setting'}
         />
         <TextBlockWidgetForm onSubmit={ctrl.onSubmit} loading={ctrl.isCreating} />

      </>
   );
}
