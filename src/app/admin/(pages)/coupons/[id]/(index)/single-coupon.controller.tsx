"use client";

import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { adminCouponsService } from "@/app/admin/services/admin-coupons.service";
import { CreateCoupon } from "@/app/admin/types/admin-coupons.type";

export default function useSingleCouponController({ id }: { id: string }) {
   const dispatch = useAppDispatch();
   const { getCouponById, updateCoupon } = useAppSelector((state) => state.admin.coupons);
   const router = useRouter();
   const onSubmit = async (formValues: CreateCoupon) => {
      if (!getCouponById.data?.id) return;

      try {
         await dispatch(
            adminCouponsService.updateCoupon.api({
               ...formValues,
               id: getCouponById.data.id,
            })
         ).unwrap();
         router.push("/admin/coupons");
      } catch (error) {
         console.error(error);
      }
   };

   // Fetch coupon details on mount
   useEffect(() => {
      if (id) {
         dispatch(adminCouponsService.getCouponById.api(id));
      }
      return () => {};
   }, [id]);

   return {
      isfetching: getCouponById.isLoading,
      data: getCouponById.data,
      onSubmit,
      isUpdating: updateCoupon.isLoading,
   };
}
