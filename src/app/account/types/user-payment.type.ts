import { PAYMENT_METHODS } from "@/app/account/constants/payment.constant";

export type IPaymentMethod = keyof typeof PAYMENT_METHODS;
export interface IPaymentMethods {
   name: IPaymentMethod;
   value: "true" | "false";
}
