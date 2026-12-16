import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminWidgetService } from "@/app/admin/services/admin-widgets.service";
import { useEffect, useRef, useState } from "react";
import { useClearFilters } from "@/shared/hooks/useClearFilters";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/shared/hooks/debounce.hook";
import { IWidget } from "@/app/admin/types/admin-widget.type";

export default function useWidgetsController() {
   const { getWidgets, deleteWidget, updateStatusWidget, getWidgetById, updateWidget } = useAppSelector((state) => state.admin.widgets);

   const searchParams = useSearchParams();
   const dispatch = useAppDispatch();
   const router = useRouter();
   const modalRef = useRef<any>(null);
   const { id } = useParams<{ id: string }>();

   // Debounced search
   const searchInput = useDebounce({
      time: 1000,
      callback(value: string) {
         dispatch(adminWidgetService.getWidgets.api(`search=${value}`));
      },
   });

   const setParam = (queryObj: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const key in queryObj) {
         params.set(key, queryObj[key]);
      }
      router.push("?" + params.toString());
   };

   const menuLink = (link: string) => {
      router.push(link);
   };

   useEffect(() => {
      const fetchWidgets = async () => {
         try {
            const result = await dispatch(adminWidgetService.getWidgets.api(searchParams.toString()));
            const widgets = result.payload?.data?.widgets || [];
            return widgets;
         } catch (err) {
            console.error("Error fetching widgets:", err);
         }
      };

      fetchWidgets();
   }, [searchParams, dispatch]);

   // Delete widget
   const onDeleteWidget = async (ids: string[]) => {
      await dispatch(adminWidgetService.deleteWidget.api(ids));
   };

   // Update status of widgets
   const onUpdateStatusWidget = async (ids: string[], status: boolean) => {
      await dispatch(adminWidgetService.updateStatusWidget.api({ status, ids }));
   };

   // Update a single widget
   const onSubmit = async (formValues: IWidget) => {
      if (!id) return;
      try {
         console.log(formValues)

         await dispatch(
            adminWidgetService.updateWidget.api({
               ...formValues,
               id,
            })
         ).unwrap();
         router.push("/admin/widgets");
      } catch (error) {
         console.error(error);
      }
   };

   // Fetch single widget by id
   useEffect(() => {
      if (id) {
         dispatch(adminWidgetService.getWidgetById.api(id));
      }
   }, [id, dispatch]);

   // Clear all filters hook
   const clearAll = useClearFilters({
      debounce: searchInput,
      fetchAction: adminWidgetService.getWidgets.api,
      basePath: "/admin/widgets",
      dispatch,
   });

   return {
      setParam,
      menuLink,
      modalRef,
      getWidgets,
      widgets: getWidgets.data,
      isLoading: getWidgets.isLoading,
      pagination: getWidgets.pagination,
      deleteWidget,
      updateStatusWidget,
      onDeleteWidget,
      onUpdateStatusWidget,
      searchInput,
      clearAll,
      isfetching: getWidgetById.isLoading,
      data: getWidgetById.data,
      onSubmit,
      isUpdating: updateWidget.isLoading,
      widgetId: id,
   };
}
