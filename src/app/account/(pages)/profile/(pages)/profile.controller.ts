"use client";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { userAuthService } from "../../../services/user-auth.service";

export default function useProfileController() {
   const dispatch = useAppDispatch();
   const { userSession } = useAppSelector((state) => state.user.auth);
   const { updateProfile } = useAppSelector((state) => state.user.auth);
   const fileds = {
      profile: {
         id: userSession.data?.id || "",
         fullName: userSession.data?.fullName || "",
         firstname: userSession.data?.fullName.split(" ")?.[0] || "",
         lastname: userSession.data?.fullName.split(" ")?.[1] || "",
         status: userSession.data?.status || "",
         email: userSession.data?.email || "",
      },
   };

   const onUpdateUserDetails = async (data: any) => {
      await dispatch(
         userAuthService.updateProfile.api({
            fullName: `${data.profile.firstname} ${data.profile.lastname}`,
         })
      );
   };

   return { fileds, onUpdateUserDetails, updateProfile };
}
