
"use client";
import React from "react";

import { Loading, PageHeader } from "@/shared/components";
import useSingleCouponController from "./single-coupon.controller";
import CouponForm from "../../partials/CouponForm";


export default function SingleCouponView({id}:{id:string}) {

   const ctrl = useSingleCouponController({id});
   // const { couponData, isLoading, isUpdating, onSubmit } = useSingleCouponController();

   if (ctrl.isfetching) {
      return <Loading className="h-[200px]" />;
   }

   return (
      <div className="p-7">
         <PageHeader //
            backLink="/admin/coupons"
            heading={`Editing ${ctrl.data?.coupon}`}
         />
         <CouponForm
            onSubmit={ctrl.onSubmit}
            patchValues={ctrl.data}
         // loading={ctrl.isUpdating}
         />
      </div>
   );
}