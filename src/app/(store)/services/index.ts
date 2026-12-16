import { combineReducers } from "@reduxjs/toolkit";

import { categoryReducer } from "./category.service";
import { myStoreReducer } from "./my-store.service";
import { cartReducer } from "./cart.service";
import { productsReducer } from "./products.service";

const storeReducers = combineReducers({
   info: myStoreReducer,
   cart: cartReducer,
   product: productsReducer,
   category: categoryReducer,
});

export default storeReducers;
