import { makeStore, AppStore, RootState } from "../store";
import { AsyncThunk } from "@reduxjs/toolkit";

type Data<Returned> = {
   store: AppStore;
   state: RootState;
   result: Returned | undefined;
};
export async function ReduxSSRThunk<Returned, ThunkArg>(thunk: AsyncThunk<Returned, ThunkArg, any>, arg: ThunkArg): Promise<Data<Returned>> {
   const store = makeStore();
   const action = await store.dispatch(thunk(arg as any));
   return {
      store,
      state: store.getState(),
      result: action.payload as Returned | undefined,
   };
}

/*
  const { slug } = await params;
   const res = await ssrPrefetch(myStoreService.getCmsInfo.api, slug);
   const page = res.result?.data as ICMSPage | null;
*/
