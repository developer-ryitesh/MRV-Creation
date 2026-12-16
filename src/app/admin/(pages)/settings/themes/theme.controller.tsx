import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminThemeService } from "@/app/admin/services/admin-theme.service";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function useThemeController() {
   const dispatch = useAppDispatch();
   const { session } = useAppSelector((state) => state.admin.auth);
   const { createTheme, getAllTheme } = useAppSelector((state) => state.admin.themes);

   const onFetchTheme = () => {
      dispatch(adminThemeService.getAllTheme.api());
   };

   const onCreateTheme = async (data: any) => {
      try {
         const payload = {
            name: data.name,
            description: data.description,
            author: session.data?.user.full_name,
            version: "1",
            previewUrl: "",
            config: data,
         };

         const isvalidData = Object.entries(data).find(([key, value]) => (value as string) === "");

         if (isvalidData) {
            toast.error("please fill all the details");
            return;
         }

         await dispatch(adminThemeService.createTheme.api(payload));
         onFetchTheme();
      } catch (error) {
         return;
      }
   };

   const onUpdateTheme = async (data: any, id: string) => {
      try {
         const isvalidData = Object.entries(data).find(([key, value]) => (value as string) === "");

         if (isvalidData) {
            toast.error("please fill all the details");
            return;
         }

         const payload = {
            id: id,
            name: data.name,
            description: data.description,
            author: session.data?.user.full_name,
            version: "1",
            previewUrl: "",
            config: data,
         };
         await dispatch(adminThemeService.updateTheme.api({ body: payload, id: id }));
         onFetchTheme();
      } catch (error) {
         return;
      }
   };

   const onActivateTheme = async (id: string) => {
      try {
         await dispatch(adminThemeService.activateTheme.api({ id }));
         onFetchTheme();
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      onFetchTheme();
   }, []);

   return { onCreateTheme, getAllTheme, createTheme, onUpdateTheme, onActivateTheme };
}
