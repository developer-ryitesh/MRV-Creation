import { Card } from "@/shared/components";
import { Button2 } from "@/shared/ui";
import React from "react";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { FaArrowLeft } from "react-icons/fa";
import { useCheckoutContext } from "../context";
import { userOrderService } from "@/app/account/services/user-order.service";
import { useRouter } from "next/navigation";
import { PAYMENT_METHODS } from "@/app/account/constants/payment.constant";
import { formatNumber } from "@/shared/pipes";
import { IPaymentMethod } from "@/app/account/types/user-payment.type";
import { userPaymentService } from "@/app/account/services/user-payment.service";

export default function Payment() {
   const { checkoutState, setState } = useCheckoutContext();
   const { createOrder } = useAppSelector((state) => state.user.order);
   const { getToCart } = useAppSelector((state) => state.store.cart);
   const { userSession } = useAppSelector((state) => state.user.auth);
   const { getPaymentMethods, makePayment } = useAppSelector((state) => state.user.payment);
   const dispatch = useAppDispatch();
   const router = useRouter();

   const onPlaceOrder = async () => {
      try {
         const { addressId, cartId, method } = checkoutState;
         const customerId = userSession.data?.id as string;
         switch (method) {
            case "COD":
               const { data: order } = await dispatch(
                  userOrderService.createOrder.api({
                     addressId,
                     cartId,
                     paymentMethod: "COD",
                  }),
               ).unwrap();
               const id = order?.id;
               if (id) router.replace(`/result?type=order&status=success&redirect=/account/orders/${id}`);
               break;
            default:
               const { data } = await dispatch(
                  userPaymentService.makePayment.api({
                     addressId,
                     cartId,
                     paymentMethod: PAYMENT_METHODS[method].value as any,
                  }),
               ).unwrap();
               const url = data.approvalUrl || data.paymentUrl || data.url;
               window.location.href = url;
               break;
         }
      } catch (error) {
         return;
      }
   };

   const onMethodChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setState((prev) => ({ ...prev, method: e.target.value as IPaymentMethod }));
   };

   const onBack = () => setState((prev) => ({ ...prev, step: 2 }));

   return (
      <div>
         <Card
            heading="PAYMENT METHOD"
            className="p-2 border-0"
            more={
               <Button2 type="button" size="sm" variant="text" accent="primary" onClick={onBack}>
                  <FaArrowLeft /> Back
               </Button2>
            }>
            <div className="flex flex-col gap-3">
               {getPaymentMethods?.data?.map((payment) => {
                  if (payment.value === "false") {
                     return "";
                  }
                  return (
                     <label htmlFor={payment.name} className="p-4 border border-gray-200 flex items-center justify-start gap-4 shadow-none cursor-pointer">
                        <input //
                           type="radio"
                           name="method"
                           value={payment.name}
                           id={payment.name}
                           checked={checkoutState.method === payment.name}
                           onChange={onMethodChange}
                        />
                        {PAYMENT_METHODS?.[payment.name]?.icon}
                        <span className="capitalize">{PAYMENT_METHODS?.[payment.name]?.label}</span>
                     </label>
                  );
               })}
            </div>
            <div className="flex flex-col gap-3 mt-3">
               <div className="flex justify-end">
                  {checkoutState.method && getToCart.data?.grandTotal && (
                     <Button2 //
                        onClick={onPlaceOrder}
                        type="submit"
                        size="md"
                        variant="default"
                        accent="primary"
                        loading={createOrder.isLoading || makePayment.isLoading}
                        disabled={Boolean(!checkoutState.method)}>
                        {checkoutState.method === "COD" //
                           ? "Place Order"
                           : `Pay ₹ ${formatNumber(getToCart.data.grandTotal)}`}
                     </Button2>
                  )}
               </div>
            </div>
         </Card>
      </div>
   );
}
