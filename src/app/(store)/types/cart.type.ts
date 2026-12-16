export interface ICart {
   cartId: string;
   totalQty: number;
   subTotal: number;
   totalWeight: number;
   items: IItem[];
   taxAmount: number;
   discountAmount: number;
   grandTotal: number;
   cartToken?: string;
   customerId?: string;
}

export interface IItem {
   itemId: string;
   productId: string;
   name: string;
   sku: string;
   thumbnail: string;
   price: number;
   priceInclTax: number;
   qty: number;
   lineTotal: number;
}
