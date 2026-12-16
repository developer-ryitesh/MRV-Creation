import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminCustomerService } from "@/app/admin/services/admin-customer.service";
import { adminOrderService } from "@/app/admin/services/admin-order.service";
import { useEffect } from "react";

export default function useSingleCustomerController({ id }: { id: string }) {
   const dispatch = useAppDispatch();
   const { getSingleCustomer } = useAppSelector((state) => state.admin.adminCustomer);
   const { getOrderByCustomerId } = useAppSelector((state) => state.admin.adminOrder);

   useEffect(() => {
         dispatch(adminCustomerService.getSingleCustomer.api(id));
         dispatch(adminOrderService.getOrderByCustomerId.api(id));
      

   }, [id]);

   return { meOrders: [], getSingleCustomer, getOrderByCustomerId };
}
