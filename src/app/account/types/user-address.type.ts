export type ICustomerAddress = {
   id: string;
   customerId: string;
   fullName: string;
   telephone: string;
   address1: string;
   address2?: string;
   postcode: string;
   city: string;
   province: string;
   country: string;
   isDefault: boolean;
   createdAt: Date;
   updatedAt: Date;
};

export interface ICheckShipping {
   deliverable: boolean;
   shippingZoneId: string;
   zoneName: string;
   shippingMethods: {
      shippingMethodId: string;
      shippingMethodName: string;
      conditionType: string;
      shippingCost: number;
      priceBasedCost: any;
      weightBasedCost: any;
   }[];
   message: string;
}
