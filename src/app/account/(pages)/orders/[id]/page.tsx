import React from "react";
import OrderDetailsSingle from "./(pages)/single-order.view.single";
import { PageProps } from "@/types";

type Props = PageProps<{ id: string }>;
export default async function page({ params }: Props) {
   const { id } = await params;
   return <OrderDetailsSingle id={id} />;
}
