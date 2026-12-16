export interface IProduct {
   id: string;
   type: string;
   visibility: boolean;
   taxClassId: any;
   groupId: string;
   variantId: any;
   sku: string;
   price: number;
   priceInclTax: number;
   weight: number;
   status: boolean;
   createdAt: string;
   updatedAt: string;
   categoryId: string;
   ProductCollection: IProductCollection[];
   productDescription: IProductDescription;
   productInventory: IProductInventory;
   productImages: IProductImage[];
   ProductAttributeValueIndex: IProductAttributeValueIndex[];
}

export interface IProductCollection {
   id: string;
   productId: string;
   collectionId: string;
}

export interface IProductDescription {
   id: string;
   productId: string;
   name: string;
   description: string;
   shortDescription: string;
   urlKey: string;
   metaTitle: string;
   metaDescription: string;
   metaKeywords: string;
}

export interface IProductInventory {
   id: string;
   productId: string;
   qty: number;
   manageStock: boolean;
   stockAvailability: boolean;
}

export interface IProductImage {
   id: string;
   productId: string;
   originImage: string;
   thumbImage: string;
   listingImage: string;
   singleImage: string;
   isMain: boolean;
}

export interface IProductAttributeValueIndex {
   id: string;
   productId: string;
   attributeId: string;
   optionId: string;
   optionText: string;
}

export interface IProductAttributeValueIndex {
   id: string;
   productId: string;
   attributeId: string;
   optionId: string;
   optionText: string;
   attribute: {
      id: string;
      attributeCode: string;
      attributeName: string;
      type: string;
      isRequired: boolean;
      displayOnFrontEnd: boolean;
      sortOrder: number;
      isFilterable: boolean;
   };
   attributeOption: {
      id: string;
      attributeId: string;
      attributeCode: string;
      optionText: string;
   };
}
