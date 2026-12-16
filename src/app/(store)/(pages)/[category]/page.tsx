import { PageProps } from "@/types";
import CollectionView from "./(page)/category.view";

export default async function CategoryPage({ params }: PageProps<{ category: string }>) {
   const { category } = await params;
   return <CollectionView category={category} />;
}
