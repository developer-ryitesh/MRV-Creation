import React, { useEffect, useState } from "react";
import { productsService } from "@/app/(store)/services/products.service";
import { useAppDispatch } from "@/libs/redux/hooks/hooks.redux";
import { LoadingWrapper, Skeleton } from "@/shared/components";
import { Swiper, SwiperSlide } from "swiper/react";
import ProductCard from "@/app/(store)/components/ProductCard";
import { Navigation } from "swiper/modules";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Button2 } from "@/shared/ui";
import { IProductImage } from "@/app/admin/types/admin-product.type";
import { Container } from "@/app/(store)/components/Container";

interface CollectionProps {
   collection: {
      collectionId?: number;
      name: string;
      description: string;
      products?: {
         items: Array<{
            productId: string;
            images: IProductImage[];
            name: string;
            shortDescription: string;
            price: number;
            priceInclTax: number;
         }>;
      };
   };
}

export default function CollectionProducts({ collection: x }: CollectionProps) {
   const id = String(x.collectionId || "");
   const dispatch = useAppDispatch();
   const [collection, setCollections] = useState({
      isLoading: true,
      data: null as CollectionProps["collection"] | null,
   });

   const getCollections = async (id: string) => {
      try {
         const data = await dispatch(productsService.getCollectionById.api(id)).unwrap();
         const collection = data?.data || [];
         const products = collection?.ProductCollection.map((x: any) => x.product);

         setCollections((prev) => ({
            ...prev,
            isLoading: false,
            data: { ...collection, products: { items: products } },
         }));
         return data;
      } catch (error) {
         setCollections(() => ({ isLoading: false, data: null }));
      }
   };

   useEffect(() => {
      if (id) getCollections(id);
      return () => {};
   }, [id]);

   if (true) {
      const prevBtnCss = `next-btn-${id}`;
      const nextBtnCss = `prev-btn-${id}`;
      return (
         <Container>
            <LoadingWrapper
               isLoading={collection.isLoading}
               className="h-64"
               template={
                  <div className="flex flex-col gap-3 my-4">
                     <Skeleton className="h-8 w-[80%] md:w-[30%] mx-auto" />
                     <Skeleton className="h-56 md:h-72" />
                  </div>
               }>
               <div className="mb-8">
                  <div>
                     <h3 className="text-center my-5 capitalize text-xl md:text-3xl font-bold text-gray-800" data-theme-collection-heading>
                        {collection?.data?.name}
                     </h3>
                     {collection.data?.description && (
                        <div //
                           dangerouslySetInnerHTML={{ __html: collection.data?.description }}
                        />
                     )}
                  </div>
                  <div className="relative" data-theme-collection-container>
                     <div className="hidden md:block px-2">
                        <Button2
                           className={[
                              "absolute left-2 top-1/2 -translate-y-1/2 z-10",
                              "prev-btn border bg-white rounded-full h-10 w-10", //
                              prevBtnCss,
                           ].join(" ")}
                           size="xs"
                           variant="text"
                           accent="dark"
                           data-theme-collection-button>
                           <IoIosArrowBack size={20} />
                        </Button2>
                     </div>
                     <Swiper
                        modules={[Navigation]}
                        navigation={{
                           nextEl: "." + nextBtnCss,
                           prevEl: "." + prevBtnCss,
                        }}
                        spaceBetween={4}
                        slidesPerView={2} // default
                        breakpoints={{
                           320: {
                              slidesPerView: 2,
                              spaceBetween: 8,
                           },
                           480: {
                              slidesPerView: 2,
                              spaceBetween: 10,
                           },
                           640: {
                              slidesPerView: 2,
                              spaceBetween: 20,
                           },
                           768: {
                              slidesPerView: 3,
                              spaceBetween: 10,
                           },
                           900: {
                              slidesPerView: 3,
                              spaceBetween: 12,
                           },
                           1024: {
                              slidesPerView: 4,
                              spaceBetween: 10,
                           },
                           1280: {
                              slidesPerView: 5,
                              spaceBetween: 14,
                           },
                        }}
                        className="reader-swiper">
                        {collection?.data?.products?.items?.map((product) => {
                           return (
                              <SwiperSlide>
                                 <ProductCard
                                    data={{
                                       productId: String(product?.productId),
                                       image: product?.images?.[0]?.listingImage,
                                       name: product.name,
                                       description: product?.shortDescription,
                                       price: product?.price,
                                       priceInclTax: product?.priceInclTax,
                                    }}
                                 />
                              </SwiperSlide>
                           );
                        })}
                     </Swiper>

                     <div className="hidden md:block px-2">
                        <Button2
                           className={[
                              "next-btn border bg-white rounded-full h-10 w-10", //
                              " absolute right-2 top-1/2 -translate-y-1/2 z-10",
                              nextBtnCss,
                           ].join(" ")}
                           size="xs"
                           variant="text"
                           accent="dark"
                           data-theme-collection-button>
                           <IoIosArrowForward size={25} />
                        </Button2>
                     </div>
                  </div>
               </div>
            </LoadingWrapper>
         </Container>
      );
   }
}
