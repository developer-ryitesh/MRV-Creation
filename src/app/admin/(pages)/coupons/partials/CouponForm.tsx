"use client";
import { Form, Formik } from "formik";
import React, { useCallback, useEffect, useState } from "react";
import GeneralFormSection from "./form-parts/GeneralForm";
import DiscountType from "./form-parts/DiscountTypeForm";
import OrderConditions from "./form-parts/OrderForm";
import CustomerForm from "./form-parts/CustomerForm";
import { Card, PageHeader } from "@/shared/components";
import { Button } from "@/shared/ui";
import { CreateCoupon } from "@/app/admin/types/admin-coupons.type";

const defaultValues: CreateCoupon = {
   status: true,
   description: "",
   discountAmount: 0,
   freeShipping: false,
   discountType: "",
   coupon: "",
   targetProducts: { maxQty: 0, products: [] },
   condition: { orderQty: 0, orderTotal: 0, requiredProducts: [] },
   userCondition: { emails: "", groups: [], purchased: 0 },
   buyxGety: [],
   maxUsesTimePerCoupon: 0,
   maxUsesTimePerCustomer: 0,
   startDate: new Date().toISOString().split("T")[0],
   endDate: new Date().toISOString().split("T")[0],
};
type Props = {
   onSubmit: (data: any) => Promise<void>;
   loading?: boolean;
   patchValues?: CreateCoupon | null;
};
export default function CouponForm({ onSubmit, patchValues }: Props) {
   const [initialValues, setInitialValues] = useState<CreateCoupon>(defaultValues);

   useEffect(() => {
      if (patchValues) {
         setInitialValues({
            status: patchValues.status,
            description: patchValues.description,
            discountAmount: patchValues.discountAmount,
            freeShipping: patchValues.freeShipping,
            discountType: patchValues.discountType,
            coupon: patchValues.coupon,
            targetProducts: patchValues.targetProducts,
            condition: patchValues.condition,
            userCondition: patchValues.userCondition,
            buyxGety: patchValues.buyxGety,
            maxUsesTimePerCoupon: patchValues.maxUsesTimePerCoupon,
            maxUsesTimePerCustomer: patchValues.maxUsesTimePerCustomer,
            startDate: patchValues.startDate ? new Date(patchValues.startDate).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
            endDate: patchValues.endDate ? new Date(patchValues.endDate).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
         });
      }
      return () => {};
   }, [patchValues]);

   const submit = useCallback(
      async (body: typeof initialValues) => {
         await onSubmit(body);
      },
      [onSubmit]
   );

   return (
      <div className="p-7">
         <PageHeader backLink="/admin/coupons" heading={patchValues ? "Update Coupon" : "Create a new coupon"} />
         <Formik
            enableReinitialize={Boolean(patchValues)}
            initialValues={initialValues}
            // onSubmit={submit}
            onSubmit={(values) => {
               submit(values);
            }}>
            {(formik) => (
               <Form>
                  <Card heading="General" className="p-5 grid grid-cols-12 gap-3">
                     <GeneralFormSection formik={formik} />
                  </Card>
                  <Card className="p-5 mt-3" heading="Discount Type">
                     <DiscountType formik={formik} />
                  </Card>
                  <div className="grid grid-cols-12 gap-3 mt-3">
                     <Card className="col-span-12 lg:col-span-8 p-5 mt-3" heading="Order conditions">
                        <OrderConditions formik={formik} />
                     </Card>
                     <Card className="col-span-12 lg:col-span-4 p-5 mt-3" heading="Customer conditions">
                        <CustomerForm formik={formik} />
                     </Card>
                  </div>
                  <hr className="my-5 border-t-1 border-[#e1e3e5]" />
                  <div className="flex justify-between items-center">
                     <div>
                        <Button type="reset" className="border-2 border-[#d72c0d] py-2 px-4 text-[#d72c0d] text-[14px] rounded-sm font-semibold cursor-pointer">
                           Cancel
                        </Button>
                     </div>
                     <div>
                        <Button type="submit" className="bg-[#008060] text-white py-2 px-4 rounded-sm text-[14px] font-semibold cursor-pointer">
                           Save
                        </Button>
                     </div>
                  </div>
               </Form>
            )}
         </Formik>
      </div>
   );
}
