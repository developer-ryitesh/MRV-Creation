"use client";
import { PageHeader } from "@/shared/components";
import useCreateWidgetController from "./menu.controller";
import MenuWidgetForm from "../../../../partials/MenuForm";

export default function MenuView() {
   const ctrl = useCreateWidgetController();

   return (
      <>
         <PageHeader backLink="/admin/widgets" heading={"widget setting"} />
         <MenuWidgetForm onSubmit={ctrl.onSubmit} loading={ctrl.isCreating} />
      </>
   );
}
