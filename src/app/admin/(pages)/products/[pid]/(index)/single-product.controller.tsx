import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminProductService } from "@/app/admin/services/admin-product.service";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { adminTaxSettingService } from "@/app/admin/services/admin-tax-setting.service";

export default function singleProductController({ pid }: { pid: string }) {
   const dispatch = useAppDispatch();
   const { singleProduct, updateProduct, createProduct,getProductWithVarients } = useAppSelector((state) => state.admin.product);
   const router = useRouter();
   const isEdit = pid !== "new";

   console.log("getproduct with varients",getProductWithVarients)

   const onUpdateSubmit = async (body: any) => {
      try {
         await dispatch(adminProductService.updateProduct.api(body)).unwrap();
         router.push("/admin/products");
      } catch (error) {
         return;
      }
   };

   const onCreateSubmit = async (body: any) => {
      try {
         await dispatch(adminProductService.createProduct.api(body)).unwrap();
         router.push("/admin/products");
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (pid !== "new") {
         dispatch(adminProductService.singleProduct.api(pid));
         dispatch(adminProductService.getProductWithVarients.api(pid));
      }
      return () => {};
   }, [pid]);

   useEffect(()=>{
      dispatch(adminTaxSettingService.getTaxClasses.api())
      return()=>{}
   },[])

   return {
      singleProduct,
      onUpdateSubmit,
      onCreateSubmit,
      updateProduct,
      createProduct,
      isEdit,
   };
}
