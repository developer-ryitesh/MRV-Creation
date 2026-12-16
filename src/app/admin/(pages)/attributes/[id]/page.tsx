import React from "react";
import SingleAttributesView from "./(index)/single-attributes.view";
import { PageProps } from "@/types";

type Props = PageProps<{ id: string }>;

export default async function SingleAttributesPage({ params }: Props) {
   const { id } = await params;
   return <SingleAttributesView id={id} />;
}
