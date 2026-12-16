"use client";
import React, { useEffect, useState } from "react";
import { useAppDispatch } from "@/libs/redux/hooks/hooks.redux";
import { getUserToken } from "@/app/account/actions/user-token.action";
import { userAuthService } from "@/app/account/services/user-auth.service";
import { myStoreService } from "@/app/(store)/services/my-store.service";

type Props = {
   children: React.ReactNode;
};

export default function CustomerSession({ children }: Props) {
   const dispatch = useAppDispatch();
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      (async () => {
         try {
            setLoading(true);
            const token = await getUserToken();
            await dispatch(myStoreService.getStore.api());
            await dispatch(myStoreService.getWidgets.api());
            await dispatch(myStoreService.getCmsPages.api());
            if (token?.accessUserToken) {
               await dispatch(userAuthService.userSession.api()).unwrap();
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
