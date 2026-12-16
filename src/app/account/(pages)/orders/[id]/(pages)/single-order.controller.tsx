"use client";
import { userOrderService } from "@/app/account/services/user-order.service";
import { IOrder } from "@/app/account/types/user.order.types";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { useEffect, useState } from "react";

export default function useSingleOrderController({ id }: { id: string }) {
   const { getSingleOrder } = useAppSelector((state) => state.user.order);
   const dispatch = useAppDispatch();

   useEffect(() => {
      if (id) dispatch(userOrderService.getSingleOrder.api(id));
   }, [id]);

   return { getSingleOrder };
}
