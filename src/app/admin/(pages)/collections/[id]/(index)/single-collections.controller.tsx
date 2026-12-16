import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminCollectionService } from "@/app/admin/services/admin-collection.service";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function useSingleCollectionsController({id}:{id:string}) {
   const { getSingleCollection, updateCollection, getCollectionProduct,createCollection } = useAppSelector((state) => state.admin.collection);
   const dispatch = useAppDispatch();
   const router = useRouter();
   const isEdit = id !=="new"

   const onUpdateSubmit = async (body: any) => {
      try {
         await dispatch(adminCollectionService.updateCollection.api(body)).unwrap();
         router.replace("/admin/collections");
      } catch (error) {
         return;
      }
   };

      const onCreateSubmit = async (body: any) => {
      try {
         delete body.id;
         await dispatch(adminCollectionService.createCollection.api(body)).unwrap();
         router.replace("/admin/collections");
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (id !== "new") {
         dispatch(adminCollectionService.getSingleCollection.api(id));
      }
      return () => {};
   }, [id]);

   return {
      onCreateSubmit,
      onUpdateSubmit,
      getSingleCollection,
      updateCollection,
      createCollection,
      isEdit
     
   };
}
