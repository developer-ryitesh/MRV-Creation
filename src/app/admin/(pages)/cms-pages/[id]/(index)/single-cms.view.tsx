"use client";
import { Loading, PageHeader } from "@/shared/components";
import useSingleCmsController from "./single-cms.controller";
import CmsForm from "../../partials/CmsForm";


export default function CmsSingleView({id}:{id:string}) {
   const ctrl = useSingleCmsController({id});
   if (ctrl.getSingleCmsPage.isLoading && ctrl.isEdit) {
      return <Loading className="h-[70vh] text-3xl" />;
   }
   const page = ctrl.getSingleCmsPage.data;
   

   return (
      <div className="p-7">
         <PageHeader //
            backLink="/admin/cms-pages"
            heading={ctrl.isEdit?`Editing ${page && page.cmsPageDescription.name}`:"Create a new page"}
         />
         <CmsForm onSubmit={ctrl.isEdit?ctrl.onUpdateCmsPage:ctrl.onCreateCmsPage} patchValues={ctrl.isEdit && page?page:undefined} loading={ctrl.updateCmsPage.isLoading || ctrl.createCmsPage.isLoading} />
      </div>
   );
}
