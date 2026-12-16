import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminCmsService } from "@/app/admin/services/admin-cms.service";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function useSingleCmsController({ id }: { id: string }) {
   const dispatch = useAppDispatch();
   const { getSingleCmsPage, updateCmsPage, createCmsPage } = useAppSelector((state) => state.admin.adminCms);
   const router = useRouter();
   const isEdit = id !== "new";

   const onUpdateCmsPage = async (body: any) => {
      try {
         const { seo, ...res } = body;
         await dispatch(adminCmsService.updateCmsPage.api({ ...res, ...seo })).unwrap();
         router.replace(`/admin/cms-pages`);
      } catch (error) {
         return;
      }
   };

   const onCreateCmsPage = async (body: any) => {
      try {
         const { seo, ...rest } = body;
         await dispatch(adminCmsService.createCmsPage.api({ ...seo, ...rest })).unwrap();
         router.replace("/admin/cms-pages");
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (id !== "new") {
         dispatch(adminCmsService.getSingleCmsPage.api(id));
      }
      return () => {};
   }, [id]);

   return {
      getSingleCmsPage,
      onUpdateCmsPage,
      onCreateCmsPage,
      updateCmsPage,
      createCmsPage,
      isEdit,
   };
}
