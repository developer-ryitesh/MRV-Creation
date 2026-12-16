import { ReduxSSRThunk } from "@/libs/redux/utils";
import SingleProductView from "./(page)/single-product.view";
import { productsService } from "@/app/(store)/services/products.service";
import { Card, NotFound } from "@/shared/components";
import React from "react";
import { IProduct } from "@/app/(store)/types/product.type";
import { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
   const { id } = await params;
   const { result } = await ReduxSSRThunk(productsService.getProductInfo.api, id);
   const page = result?.data as IProduct | null;
   return {
      title: page?.productDescription.name || "",
      description: page?.productDescription.metaDescription || "",
      keywords: page?.productDescription.metaKeywords || "",
   };
}

export default async function SingleProductPage({ params }: Props) {
   const { id } = await params;
   const { result } = await ReduxSSRThunk(productsService.getProductInfo.api, id);
   const product = result?.data as IProduct | null;

   if (!product) {
      return <NotFound />;
   }
   return <SingleProductView product={product} />;
}
