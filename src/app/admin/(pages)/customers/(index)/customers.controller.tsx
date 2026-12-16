import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminCustomerService } from "@/app/admin/services/admin-customer.service";
import { useDebounce } from "@/shared/hooks";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useClearFilters } from "@/shared/hooks/useClearFilters";

export default function useCustomersController() {
   const dispatch = useAppDispatch();
   const { getCustomers, updateCustomerStatus } = useAppSelector((state) => state.admin.adminCustomer);
   const searchParams = useSearchParams();
   const router = useRouter();
   const debounce = useDebounce({
      time: 1000,
      callback(value) {
         dispatch(adminCustomerService.getCustomers.api(`search=${value}`));
      },
   });

   const setParam = (queryObj: any) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const key in queryObj) {
         params.set(key, queryObj[key]);
      }
      router.push("?" + params.toString());
   };

   const onUpdateCustomerStatus = async (body: { ids: string[]; status: boolean }) => {
      try {
         await dispatch(adminCustomerService.updateCustomerStatus.api(body)).unwrap();
         dispatch(adminCustomerService.getCustomers.api(searchParams.toString()));
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      dispatch(adminCustomerService.getCustomers.api(searchParams.toString()));
      return () => {};
   }, [searchParams]);

   const clearAll = useClearFilters({
      debounce,
      fetchAction: adminCustomerService.getCustomers.api,
      basePath: "/admin/customers",
      dispatch,
   });

   return { getCustomers, setParam, debounce, onUpdateCustomerStatus, updateCustomerStatus, clearAll };
}
