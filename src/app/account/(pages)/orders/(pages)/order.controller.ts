"use client";
import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { IOrder } from "@/app/admin/types/admin-order.type";
import { useEffect, useState } from "react";
import { useAppDispatch } from "@/libs/redux/hooks/hooks.redux";
import { userOrderService } from "@/app/account/services/user-order.service";

export default function useOrderController() {
   const { getOrders } = useAppSelector((state) => state.user.order);
   const [order, setOrder] = useState<IOrder>();
   const dispatch = useAppDispatch()

   const handlerOrderdescription = (orderNumber: number) => {
      const temp = getOrders.data;
      const res = temp.find((elem) => elem.orderNumber === orderNumber);
      setOrder(res);
   };

   useEffect(()=>{
      dispatch(userOrderService.getOrders.api())
   },[])

   return { getOrders, order, handlerOrderdescription };
}
