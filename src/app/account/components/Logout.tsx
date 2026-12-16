"use client";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Button2 } from "@/shared/ui";
import { useRouter } from "next/navigation";
import React from "react";
import { IoLogOutOutline } from "react-icons/io5";
import { userAuthService } from "../services/user-auth.service";
import { FiLogOut } from "react-icons/fi";

const useLogout = () => {
   const { logout } = useAppSelector((state) => state.user.auth);
   const dispatch = useAppDispatch();
   const router = useRouter();

   const onLogout = async () => {
      try {
         await dispatch(userAuthService.logout.api()).unwrap();
         await dispatch(userAuthService.userSession.api());
         router.replace("/");
      } catch (error) {
         return;
      }
   };
   return { onLogout, isLoading: logout.isLoading };
};
export default function Logout() {
   const { onLogout, isLoading } = useLogout();
   return (
      <>
         <Button2 size="md" variant="link" accent="error" className="justify-start" loading={isLoading} onClick={onLogout}>
            <FiLogOut size={22} /> <span className="hidden lg:block">logout</span>
         </Button2>
      </>
   );
}
