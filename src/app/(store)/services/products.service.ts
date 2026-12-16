import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IProduct } from "../types/product.type";
import { IPagination } from "@/shared/components";
import { ICollection } from "@/app/admin/types/admin-collection.type";

type IFilter = {
   minPrice: null | number;
   maxPrice: null | number;
};

const initialState = {
   getCollectionById: {
      loading: true,
      data: null as ICollection | null,
   },
   getProductInfo: {
      loading: true,
      data: null as IProduct | null,
   },
   getProducts: {
      loading: true,
      data: [] as IProduct[],
      pagination: null as null | IPagination,
      priceRange: null as IFilter | null,
   },
   getVarients: {
      loading: true,
      data: [] as IProduct[] | null,
   },
};

type Builder = ActionReducerMapBuilder<typeof initialState>;
class ProductsService extends HttpInterceptor {
   getProducts = {
      api: createAsyncThunk("!getProducts", async (string: string | undefined = "", thunkAPI) => {
         try {
            const { data } = await this.axios.get("/products" + string);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: Builder) {
         builder.addCase(this.api.pending, (state) => {
            state.getProducts.loading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            const { pagiantion, products = [], priceRange } = action?.payload?.data;
            state.getProducts.loading = false;
            state.getProducts.data = products;
            state.getProducts.pagination = pagiantion;
            state.getProducts.priceRange = priceRange;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getProducts.loading = false;
            state.getProducts.data = [];
            state.getProducts.pagination = null;
            state.getProducts.priceRange = null;
         });
      },
   };

   getCollectionById = {
      api: createAsyncThunk("!getCollection", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.axios.get(`/collection/by-id/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: Builder) {
         builder.addCase(this.api.pending, (state) => {
            state.getCollectionById.loading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.getCollectionById.loading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getCollectionById.loading = false;
         });
      },
   };

   getProductInfo = {
      api: createAsyncThunk("!getProductInfo", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.axios.get(`/products/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: Builder) {
         builder.addCase(this.api.pending, (state) => {
            state.getProductInfo.loading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getProductInfo.loading = false;
            state.getProductInfo.data = action?.payload?.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getProductInfo.loading = false;
            state.getProductInfo.data = null;
         });
      },
   };

   getVarients = {
      api: createAsyncThunk("!getVarients", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.axios.get(`/products/product-varients/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: Builder) {
         builder.addCase(this.api.pending, (state) => {
            state.getVarients.loading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getVarients.loading = false;
            state.getVarients.data = action?.payload?.data?.varients;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getVarients.loading = false;
            state.getVarients.data = null;
         });
      },
   };

   private slice = createSlice({
      name: "ProductsService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getCollectionById.reducer(builder);
         this.getProductInfo.reducer(builder);
         this.getProducts.reducer(builder);
         this.getVarients.reducer(builder);
      },
   });

   reducer = this.slice.reducer;
   actions = this.slice.actions;
}

export const productsService = new ProductsService();
export const productsReducer = productsService.reducer;
export const productsActions = productsService.actions;
