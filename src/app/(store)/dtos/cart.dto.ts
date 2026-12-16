export type AddToCartDTO = {
   productId: string;
   qty: number;
};

export type UpdateToCartDTO = {
   itemId: string;
   qty: number;
};

export type CreateCartAddressDTO = {
   isShippingAddress: boolean;
   isBillingAddress: boolean;
   customerAddressId: string;
};
