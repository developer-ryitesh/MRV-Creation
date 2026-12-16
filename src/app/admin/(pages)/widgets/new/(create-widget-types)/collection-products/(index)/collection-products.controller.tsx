"use client";

import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminWidgetService } from "@/app/admin/services/admin-widgets.service";
import { useRouter } from "next/navigation";

export default function useCreateWidgetController() {
   const dispatch = useAppDispatch();
   const { createWidget } = useAppSelector((s) => s.admin.widgets);
   const router = useRouter();

   const onSubmit = async (values: any) => {
      try {
         await dispatch(adminWidgetService.createWidget.api(values)).unwrap();
         router.replace("/admin/widgets");
      } catch (err) {
         // Optionally add toast or error UI here
         console.error("Failed to create widget", err);
      }
   };

   return {
      isCreating: createWidget.isLoading,
      onSubmit,
   };
}
