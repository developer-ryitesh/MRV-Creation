import React from "react";
import CollectionSingleView from "./(index)/single-collection.view";
import { PageProps } from "@/types";

type Props = PageProps<{ id: string }>;

export default async function CollectionSinglePage({ params }: Props) {
   const { id } = await params;
   return <CollectionSingleView id={id} />;
}
