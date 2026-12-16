import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminOrderService } from "@/app/admin/services/admin-order.service";
import { useCallback, useEffect } from "react";
import { IFormikSubmit } from "@/libs/formik";

export default function singleOrderController({ id }: { id: string }) {
   const dispatch = useAppDispatch();
   const { getAdminSingleOrders, getOrderShipment } = useAppSelector((state) => state.admin.adminOrder);
   const cancelOrder = useCallback(() => {
      if (id) {
         dispatch(adminOrderService.cancelAdminOrder.api(id));
      }
   }, [id, dispatch]);

   const onCreateShipment: IFormikSubmit = async (value, formHelper) => {
      try {
         await dispatch(adminOrderService.createShipment.api({ orderId: id, ...value })).unwrap();
         dispatch(adminOrderService.getOrderShipment.api(id));
         dispatch(adminOrderService.getAdminSingleOrders.api(id));
         formHelper?.callback?.();
      } catch (error) {
         return;
      }
   };

   const onUpdateShipment: IFormikSubmit = async (value, formHelper) => {
      try {
         await dispatch(adminOrderService.updateShipment.api({ id: getOrderShipment.data?.id, ...value })).unwrap();
         dispatch(adminOrderService.getOrderShipment.api(id));
         dispatch(adminOrderService.getAdminSingleOrders.api(id));
         formHelper?.callback?.();
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (id) {
         dispatch(adminOrderService.getOrderShipment.api(id));
         dispatch(adminOrderService.getAdminSingleOrders.api(id));
      }
      return () => {};
   }, [id]);

   return {
      isfetching: getAdminSingleOrders.isLoading,
      orderById: getAdminSingleOrders.data,
      cancelOrder,
      getOrderShipment,
      onCreateShipment,
      onUpdateShipment,
      // onSubmit,
      // isUpdating: updateProduct.isLoading,
   };
}
