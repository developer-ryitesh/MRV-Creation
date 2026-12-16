import { PageProps } from "@/types";
import React from "react";
import SingleOrderView from "./(index)/single-order";

type Props = PageProps<{ id: string }>;
export default async function SingleOrderPage({ params }: Props) {
   const { id } = await params;
   return <SingleOrderView id={id} />;
}
