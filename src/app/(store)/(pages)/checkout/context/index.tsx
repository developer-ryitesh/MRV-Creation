import { IPaymentMethod } from "@/app/account/types/user-payment.type";
import React, { createContext, ReactNode, useContext, useState } from "react";

type IState = {
   step: number;
   method: IPaymentMethod;
   addressId: string;
   cartId: string;
};

type ContextType = {
   checkoutState: IState;
   setState: React.Dispatch<React.SetStateAction<IState>>;
};
const checkoutContext = createContext<ContextType | undefined>(undefined);

function CheckoutProvider({ children }: { children: ReactNode }) {
   const [checkoutState, setState] = useState({
      step: 1,
      method: "" as IPaymentMethod,
      addressId: "",
      cartId: "",
   });

   return (
      <checkoutContext.Provider value={{ checkoutState, setState }}>
         {/*  */}
         {children}
         {/*  */}
      </checkoutContext.Provider>
   );
}

const useCheckoutContext = () => {
   const ctx = useContext(checkoutContext);
   if (!ctx) {
      throw new Error("useCheckout must be used inside CheckoutContext");
   }
   return ctx;
};

export { CheckoutProvider, useCheckoutContext };
