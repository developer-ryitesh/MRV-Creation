"use client";
import React from "react";
import { ProductSlider } from "./ProductSlider";
import useProductsController from "@/app/admin/(pages)/products/(index)/products.controller";

export function ProductSliderList() {
   const products = useProductsController();
   const productList = products.getProducts.data;
   if (!productList || !productList || productList.length === 0) {
      return (
         <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-4">No Products Available</h1>
            <p className="text-gray-700">Currently, there are no products to display.</p>
         </div>
      );
   }
   const handleAddToCart = (product: any) => {};

   return (
      <div className="py-8">
         <ProductSlider title={"Featured Products"} products={productList} onAddToCart={handleAddToCart} />
      </div>
   );
}
