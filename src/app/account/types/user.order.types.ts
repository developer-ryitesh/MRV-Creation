import { ORDER_STATUS, PAYMENT_STATUS, SHIPMENT_STATUS } from "../constants/order.constant";

type IOrderStatus = keyof typeof ORDER_STATUS;
type IPaymentStatus = keyof typeof PAYMENT_STATUS;
type IShipmentStatus = keyof typeof SHIPMENT_STATUS;

export interface IOrder {
   id: string;
   integrationOrderId: string | null;
   sid: string | null;
   orderNumber: number;
   status: IOrderStatus;
   cartId: string;
   currency: string;
   customerId: string;
   customerEmail: string;
   customerFullName: string;
   userIp: string;
   userAgent: string | null;
   coupon: string | null;
   shippingFeeExclTax: number | null;
   shippingFeeInclTax: number | null;
   discountAmount: number | null;
   subTotal: string;
   subTotalInclTax: string;
   subTotalWithDiscount: string;
   subTotalWithDiscountInclTax: number;
   totalQty: number;
   totalWeight: string;
   taxAmount: string;
   taxAmountBeforeDiscount: string;
   shippingTaxAmount: string;
   shippingNote: string | null;
   grandTotal: string;
   shippingMethod: string | null;
   shippingMethodName: string | null;
   shippingAddressId: string;
   paymentMethod: string;
   paymentMethodName: string | null;
   billingAddressId: string;
   shipmentStatus: IShipmentStatus;
   paymentStatus: IPaymentStatus;
   createdAt: string;
   updatedAt: string;
   totalTaxAmount: string;
   OrderItem: OrderItem[];
   shippingAddress: Address;
   billingAddress: Address;
   timeline: {
      payment: {
         active: string[];
         next: string[];
      };
      shipment: {
         active: string[];
         next: string[];
      };
      order: {
         active: string[];
         next: string[];
      };
   };
}

export interface OrderItem {
   id: string;
   orderId: string;
   productId: string;
   referer: string | null;
   productSku: string;
   productName: string;
   thumbnail: string;
   productWeight: string;
   productPrice: string;
   productPriceInclTax: string;

   qty: number;
   finalPrice: string;
   finalPriceInclTax: string;

   taxPercent: string;
   taxAmount: string;
   taxAmountBeforeDiscount: string;
   discountAmount: string;

   lineTotal: string;
   lineTotalWithDiscount: string;
   lineTotalInclTax: string;
   lineTotalWithDiscountInclTax: string;

   requestedData: any | null;

   product: Product;
}

// TODO:import for (store)/type/Product
export interface Product {
   id: string;
   type: string;
   visibility: boolean;
   taxClassId: string | null;
   groupId: string;
   variantId: string | null;
   sku: string;
   price: number;
   weight: number;
   status: boolean;
   createdAt: string;
   updatedAt: string;
   categoryId: string;
}

export interface Address {
   id: string;
   fullName: string;
   postcode: string;
   telephone: string;
   country: string;
   province: string;
   city: string;
   address1: string;
   address2: string;
}
