import { cartService } from "@/app/(store)/services/cart.service";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { useEffect } from "react";
import { useCheckoutContext } from "../context";
import { userPaymentService } from "@/app/account/services/user-payment.service";

export default function useCheckoutController() {
   const { userSession } = useAppSelector((state) => state.user.auth);
   const { checkoutState } = useCheckoutContext();
   const dispatch = useAppDispatch();

   useEffect(() => {
      dispatch(cartService.getToCart.api());
      dispatch(userPaymentService.getPaymentMethods.api());
      return () => {};
   }, []);

   return { checkoutState, userSession };
}
