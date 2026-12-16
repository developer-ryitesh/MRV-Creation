import { configureStore } from "@reduxjs/toolkit";
import configs from "@/configs";
import { loggerMiddleware, toastMiddleware } from "./middlewares";

export const makeStore = () => {
   return configureStore({
      reducer: configs.rootReducer,
      middleware: (getDefaultMiddleware) => {
         const middlewares = getDefaultMiddleware();
         if (typeof window !== "undefined") {
            return middlewares.concat(toastMiddleware).concat(loggerMiddleware);
         }
         return middlewares;
      },
   });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
