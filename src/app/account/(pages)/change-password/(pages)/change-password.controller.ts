"use client";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { useState } from "react";
import { userAuthService } from "../../../services/user-auth.service";

export default function useChangePasswordController() {
   const dispatch = useAppDispatch();
   const { updatePassword } = useAppSelector((state) => state.user.auth);
   const [initialValues, setInitialValue] = useState({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
   });
   const resetPassword = (data: any) => {
      dispatch(userAuthService.updatePassword.api(data.newPassword));
   };
   return { initialValues, dispatch, resetPassword, updatePassword };
}
