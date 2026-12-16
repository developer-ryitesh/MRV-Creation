import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ICMSPage, IStore } from "../types/store.type";

const initialState = {
   getStore: {
      isLoading: true,
      data: null as IStore | null,
   },
   getWidgets: {
      isLoading: true,
      data: null as any,
   },
   getCmsPages: {
      isLoading: true,
      data: [] as ICMSPage[],
   },
   getCmsInfo: {
      isLoading: true,
      data: null as ICMSPage | null,
   },
};

type ReducersServiceType = ActionReducerMapBuilder<typeof initialState>;
class MyStoreService extends HttpInterceptor {
   getStore = {
      api: createAsyncThunk("!getStore", async (_, thunkAPI) => {
         try {
            const { data } = await this.axios.get("/store");
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(error);
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getStore.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            const configs = action.payload?.data?.config || [];
            const store = Object.fromEntries(configs.map(({ name, value }: any) => [name, value]));
            action.payload.data.config = store;
            state.getStore.isLoading = false;
            state.getStore.data = action.payload.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getStore.isLoading = false;
            state.getStore.data = null;
         });
      },
   };

   getWidgets = {
      api: createAsyncThunk("!getWidgets", async (_, thunkAPI) => {
         try {
            const { data } = await this.axios.get("/widgets");
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(error);
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getWidgets.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getWidgets.isLoading = false;
            state.getWidgets.data = action.payload.data || [];
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getWidgets.isLoading = false;
            state.getWidgets.data = [];
         });
      },
   };

   getCmsPages = {
      api: createAsyncThunk("!getCmsPages", async (_, thunkAPI) => {
         try {
            const { data } = await this.axios.get("/cms-pages");
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(error);
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getCmsPages.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getCmsPages.isLoading = false;
            state.getCmsPages.data = action.payload?.data || [];
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getCmsPages.isLoading = false;
            state.getCmsPages.data = [];
         });
      },
   };

   getCmsInfo = {
      api: createAsyncThunk("!getCmsInfo", async (slug: string, thunkAPI) => {
         try {
            const { data } = await this.axios.get(`/cms-pages/slug/${slug}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(error);
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getCmsInfo.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getCmsInfo.isLoading = false;
            state.getCmsInfo.data = action.payload?.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getCmsInfo.isLoading = false;
            state.getCmsInfo.data = null;
         });
      },
   };

   private slice = createSlice({
      name: "MyStoreService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getStore.reducer(builder);
         this.getWidgets.reducer(builder);
         this.getCmsPages.reducer(builder);
         this.getCmsInfo.reducer(builder);
      },
   });
   reducer = this.slice.reducer;
   actions = this.slice.actions;
}

export const myStoreService = new MyStoreService();
export const myStoreReducer = myStoreService.reducer;
export const myStoreActions = myStoreService.actions;
