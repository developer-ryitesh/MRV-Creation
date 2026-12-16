import { IProductImage } from "./product.type";

export interface ICollection {
   price: number;
   images: IProductImage[];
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
