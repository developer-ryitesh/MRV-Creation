import { combineReducers } from "@reduxjs/toolkit";
import { userAddressReducer } from "./user-address.service";
import { userOrderReducer } from "./user-order.service";
import { userAuthReducer } from "./user-auth.service";
import { userPaymentReducer } from "./user-payment.service";

const userReducers = combineReducers({
   auth: userAuthReducer,
   address: userAddressReducer,
   order: userOrderReducer,
   payment: userPaymentReducer,
});

export default userReducers;
