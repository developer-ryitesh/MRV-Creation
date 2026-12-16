"use client";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminCouponsService } from "@/app/admin/services/admin-coupons.service";
import { useRouter } from "next/navigation";

export default function useCreateCouponController() {
   const dispatch = useAppDispatch();
   const { createCoupon } = useAppSelector((s) => s.admin.coupons);
   const router = useRouter();

   const onSubmit = async (values: any) => {
      try {
         await dispatch(adminCouponsService.createCoupon.api(values)).unwrap();
         router.replace("/admin/coupons");
      } catch (error) {
         return;
      }
   };

   return { isCreating: createCoupon.isLoading, onSubmit };
}
