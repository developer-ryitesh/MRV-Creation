import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { useDebounce } from "@/shared/hooks";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useClearFilters } from "@/shared/hooks/useClearFilters";
import { adminCouponsService } from "@/app/admin/services/admin-coupons.service";

export default function useCouponsController() {
   const { getAllCoupons, deleteCoupan, updateStatusCoupan } = useAppSelector((state) => state.admin.coupons);
   const dispatch = useAppDispatch();
   const searchParams = useSearchParams();
   const router = useRouter();
   const debounce = useDebounce({
      time: 1000,
      callback(value) {
         dispatch(adminCouponsService.getAllCoupons.api(`search=${value}`));
      },
   });
   const setParam = (queryObj: any) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const key in queryObj) {
         params.set(key, queryObj[key]);
      }
      router.push("?" + params.toString());
   };

   const onDeleteCoupan = async (ids: string[]) => {
      await dispatch(adminCouponsService.deleteCoupan.api(ids));
   };

   const onUpdateStatusCoupan = async (ids: string[], status: boolean) => {
      await dispatch(adminCouponsService.updateStatusCoupan.api({ status, ids }));
   };

   useEffect(() => {
      dispatch(adminCouponsService.getAllCoupons.api(searchParams.toString()));
      return () => {};
   }, [searchParams]);

   const clearAll = useClearFilters({
      debounce,
      fetchAction: adminCouponsService.getAllCoupons.api,
      basePath: "/admin/coupons",
      dispatch,
   });

   return {
      coupons: getAllCoupons.data,
      isFetching: getAllCoupons.isLoading,
      pagination: getAllCoupons.pagination,
      debounce,
      setParam,
      clearAll,
      onDeleteCoupan,
      deleteCoupan,
      onUpdateStatusCoupan,
      updateStatusCoupan,
   };
}
