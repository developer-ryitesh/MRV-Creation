import { Container } from "@/app/(store)/components/Container";
import { Breadcrum, Card } from "@/shared/components";
import React from "react";
import HtmlTemplete from "../partials/HtmlTemplete";
import { formatNumber } from "@/shared/pipes";
import { IProduct } from "@/app/(store)/types/product.type";
import AddToCart from "../partials/AddToCart";
import ProductGallary from "../partials/ProductGallary";
import Variants from "../partials/Variants";

export default function SingleProductView({ product }: { product: IProduct }) {
   return (
      <Container>
         <Breadcrum
            className="my-3"
            pathList={[
               { label: "Home", link: "/" }, //
               { label: product.productDescription?.name || "Products" }, //
            ]}
         />
         <div className="flex flex-col md:flex-row mb-3 md:gap-10">
            <div className="col-span-12 md:col-span-4">
               <Card className="border-0 shadow-none border-gray-200 w-[300px] md:w-[450px] mx-auto">
                  <ProductGallary product={product} />
               </Card>
            </div>
            <div className="col-span-12 md:col-span-8">
               <div className="flex flex-col gap-2 mt-2">
                  <div>
                     <h1 className="text-3xl font-medium capitalize">{product.productDescription.name}</h1>
                     <hr className="border-t border-gray-200 my-2" />
                  </div>
                  <div>
                     <p className="text-sm">{product.productDescription.shortDescription || "-"}</p>
                  </div>
                  <div>
                     <span className="text-4xl block mt-3 font-bold">₹ {formatNumber(product.priceInclTax)}</span>
                  </div>
                  <div>
                     <span className="text-sm uppercase font-semibold">SKU</span>
                     <span className="block text-sm text-gray-500">{product.sku}</span>
                  </div>
                  <div className="grid grid-cols-3">
                     {product?.ProductAttributeValueIndex.map(({ attribute, attributeOption }) => (
                        <div>
                           <span className="text-sm uppercase font-semibold">{attribute?.attributeName}</span>
                           <span className="block text-sm text-gray-500">{attributeOption?.optionText}</span>
                        </div>
                     ))}
                  </div>
               </div>
               {product.variantId && <Variants product={product} />}
               <AddToCart product={product} />
               <HtmlTemplete html={product.productDescription.description} />
            </div>
         </div>
      </Container>
   );
}
