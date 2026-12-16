import storeReducers from "@/app/(store)/services";
import userReducers from "@/app/account/services";
import adminReducers from "@/app/admin/services";
import { placeLookupReducer } from "@/shared/services/place-lookup.service";
import { combineReducers } from "@reduxjs/toolkit";

const configs = {
   rootReducer: combineReducers({
      admin: adminReducers,
      user: userReducers,
      store: storeReducers,
      public: combineReducers({ placeLookup: placeLookupReducer }),
   }),
};
   
export default configs;
