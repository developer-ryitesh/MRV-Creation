import React from "react";
import SingleCustomerView from "./(index)/single-customer.view";
import { PageProps } from "@/types";

type Props = PageProps<{ id: string }>;
export default async function SingleCustomerPage({ params }: Props) {
   const { id } = await params;
   return <SingleCustomerView id={id} />;
}
