import React from "react";
import SingleProductView from "./(index)/single-product.view";
import { PageProps } from "@/types";

type Props = PageProps<{ pid: string }>;

export default async function SingleProductPage({ params }: Props) {
   const { pid } = await params;
   return <SingleProductView pid={pid} />;
}
