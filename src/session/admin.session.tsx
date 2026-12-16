"use client";
import { useAppDispatch } from "@/libs/redux/hooks/hooks.redux";
import { authAdminService } from "@/app/admin/services/admin-auth.service";
import React, { useEffect, useState } from "react";
import { getAdminTokens } from "@/app/admin/actions/admin-tokens.action";

type Props = {
   children: React.ReactNode;
};

export default function AdminSession({ children }: Props) {
   const dispatch = useAppDispatch();
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      (async () => {
         try {
            setLoading(true);
            const token = await getAdminTokens();
            if (token?.accessToken) {
               await dispatch(authAdminService.adminSession.api()).unwrap();
            }
            setLoading(false);
         } catch (err) {
            setLoading(false);
         }
      })();
   }, [dispatch]);

   if (loading)
      return (
         <div className="h-screen flex items-center justify-center">
            <span className="loader" />
         </div>
      );

   return children;
}
