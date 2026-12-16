import { Container } from "@/app/(store)/components/Container";
import { myStoreService } from "@/app/(store)/services/my-store.service";
import { ICMSPage } from "@/app/(store)/types/store.type";
import { ReduxSSRThunk } from "@/libs/redux/utils";
import { Breadcrum, NotFound } from "@/shared/components";
import { PageProps } from "@/types";
import { Metadata } from "next";
import React from "react";

/*----------[type]---------------------*/
type Props = PageProps<{ slug: string }>;

/*---------[SEO]------------*/
export async function generateMetadata({ params }: Props): Promise<Metadata> {
   const { slug } = await params;
   const res = await ReduxSSRThunk(myStoreService.getCmsInfo.api, slug);
   const page = res.result?.data as ICMSPage | null;
   return {
      title: page?.cmsPageDescription.name || "",
      description: page?.cmsPageDescription.metaDescription || "",
      keywords: page?.cmsPageDescription.metaKeywords || "",
   };
}

/*---------[Page]------------*/
export default async function CmsPage({ params }: Props) {
   const { slug } = await params;
   const res = await ReduxSSRThunk(myStoreService.getCmsInfo.api, slug);
   const page = res.result?.data as ICMSPage | null;

   if (!page) return <NotFound />;

   return (
      <>
         <Container className="min-h-[85vh] py-2">
            <Breadcrum
               className="bg-gray-200 mb-2"
               pathList={[
                  { label: "Pages", link: "/" }, //
                  { label: page?.cmsPageDescription?.name },
               ]}
            />
            <div
               dangerouslySetInnerHTML={{
                  __html: page?.cmsPageDescription?.content || "",
               }}
            />
         </Container>
      </>
   );
}
