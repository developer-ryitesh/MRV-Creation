export interface ISearchProduct {
   id: string;
   price: string;
   categoryId: string;
   sku: string;
   groupId: string;
   productDescription: {
      id: string;
      name: string;
      metaDescription: string;
   };
}
