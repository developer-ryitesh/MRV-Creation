import React from "react";
import { Area } from "../core/Area";
import ProductCard from "@/app/(store)/components/ProductCard";

interface IProduct {
   price: number;
   images: IImage[];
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
interface IImage {
   id: string;
   productId: string;
   originImage: string;
   thumbImage: string;
   listingImage: string;
   singleImage: string;
   isMain: boolean;
}
type Props = {
   products: IProduct[];
   countPerRow: number;
};
export default function ProductList({ products = [], countPerRow = 3 }: Props) {
   if (products.length === 0) {
      return (
         <div className="product-list">
            <div className="text-center">{"There is no product to display"}</div>
         </div>
      );
   }

   let className = "bg-gray-100 p-3 ";
   switch (countPerRow) {
      case 3:
         className += "grid grid-cols-2 md:grid-cols-3 gap-4";
         break;
      case 4:
         className += "grid grid-cols-2 md:grid-cols-4 gap-4";
         break;
      case 5:
         className += "grid grid-cols-2 md:grid-cols-5 gap-4";
         break;
      default:
         className += "grid grid-cols-2 md:grid-cols-3 gap-4";
   }

   return (
      <div className={className}>
         {products.map((product) => {
            return (
               <Area
                  id="productListingItem"
                  className="listing-item"
                  product={product}
                  key={product.productId}
                  coreComponents={[
                     {
                        component: { default: ProductCard },
                        props: {
                           data: {
                              productId: product.productId,
                              image: product?.images?.[0]?.listingImage,
                              name: product.name,
                              description: product.shortDescription,
                              price: product.price,
                           },
                        },
                        sortOrder: 10,
                        id: "thumbnail",
                     },
                  ]}
               />
            );
         })}
      </div>
   );
}
