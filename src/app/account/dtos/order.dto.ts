import { IPaymentMethod } from "../types/user-payment.type";

export interface CreateOrderDTO {
   cartId: string;
   addressId?: string;
   paymentMethod: IPaymentMethod;
}
