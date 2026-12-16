import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ICollection } from "@/app/admin/types/admin-collection.type";
import { IPagination } from "@/types";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
   getCollection: {
      isLoading: true,
      data: [] as ICollection[],
      pagination: null as null | IPagination,
   },
   createCollection: {
      isLoading: false,
   },
   delateCollections: {
      isLoading: false,
   },
   getSingleCollection: {
      isLoading: true,
      data: null as null | ICollection,
   },
   updateCollection: {
      isLoading: false,
   },
   getCollectionProduct: {
      isLoading: false,
      data: [] as any,
      totalPages: 0,
      currPage: 0,
   },
   removeCollectionProduct: {
      isLoading: false,
   },
   createCollectionProduct: {
      isLoading: false,
   },
   getProductNotInCollection:{
      isLoading:false,
      data:[] as any,
      totalPages:0,
      currPage:0
   }
};

type ReducersServiceType = ActionReducerMapBuilder<typeof initialState>;
class AdminCollectionService extends HttpInterceptor {
   getCollection = {
      api: createAsyncThunk("!getCollection", async (query: string, thunkAPI) => {
         try {
            const queryString = query ? "?" + query : "";
            const { data } = await this.admin.get(`/admin/collection${queryString}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getCollection.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            const { collections, ...rest } = action.payload?.data;
            state.getCollection.isLoading = false;
            state.getCollection.data = collections;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getCollection.isLoading = false;
         });
      },
   };

   createCollection = {
      api: createAsyncThunk("createCollection", async (body, thunkAPI) => {
         try {
            const { data } = await this.admin.post(`/admin/collection`, body);
            thunkAPI.dispatch(this.getCollection.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.createCollection.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.createCollection.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createCollection.isLoading = false;
         });
      },
   };

   delateCollections = {
      api: createAsyncThunk("delateCollections", async (ids: string[], thunkAPI) => {
         try {
            const { data } = await this.admin.delete("/admin/collection/multiple", {
               data: { ids },
            });
            thunkAPI.dispatch(this.getCollection.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.delateCollections.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.delateCollections.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.delateCollections.isLoading = false;
         });
      },
   };

   getSingleCollection = {
      api: createAsyncThunk("!getSingleCollection", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`/admin/collection/by-id/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getSingleCollection.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getSingleCollection.isLoading = false;
            state.getSingleCollection.data = action.payload?.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getSingleCollection.isLoading = false;
         });
      },
   };
   fetchCollectionProduct = {
      api: createAsyncThunk("!getCollectionProducts", async ({ categoryId, page, search }: { categoryId: string; page?: number; search?: string }, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`admin/collection/${categoryId}/all-data?page=${page}&search=${search ? search : ""}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getCollectionProduct.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getCollectionProduct.isLoading = false;
            state.getCollectionProduct.data = [...action.payload.data.result];
            state.getCollectionProduct.totalPages = action.payload.data.totalPages;
            state.getCollectionProduct.currPage = action.payload.data.currPage || 0;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getCollectionProduct.isLoading = false;
         });
      },
   };
   removeProductFromCollections = {
      api: createAsyncThunk("removeProductFromCollection", async ({ collectionId, productId }: { collectionId: string; productId: string }, thunkAPI) => {
         try {
            const { data } = await this.admin.patch(`admin/collection/${collectionId}/remove-single-product`, { productId });
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.removeCollectionProduct.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getCollectionProduct.isLoading = false;
            
         });

         builder.addCase(this.api.rejected, (state) => {
            state.getCollectionProduct.isLoading = false;
         });
      },
   };

   createCollectionProduct = {
      api: createAsyncThunk("createCollectionProduct", async ({ collectionId, productId }: { collectionId: string; productId: string }, thunkAPI) => {
         try {
            const { data } = await this.admin.post(`/admin/collection/${collectionId}/add-single-product`, { productId });
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.createCollectionProduct.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.createCollectionProduct.isLoading = false;
            state.getCollectionProduct.data.push(action.payload.data);
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createCollectionProduct.isLoading = false;
         });
      },
   };

   updateCollection = {
      api: createAsyncThunk("updateCollection", async (body: any, thunkAPI) => {
         try {
            const { data } = await this.admin.patch(`/admin/collection`, body);
            thunkAPI.dispatch(this.getCollection.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.updateCollection.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.updateCollection.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateCollection.isLoading = false;
         });
      },
   };

   getProductNotInCollection = {
      api:createAsyncThunk("!getProductNotInCollection",async({collectionId,page,search}:{collectionId:string,page:string,search?:string},thunkAPI)=>{
         try{
            const {data} = await this.admin.get(`/admin/collection/${collectionId}/not-in-collection?page=${page}&search=${search?search:""}`)
            return data
         }catch(error:any){
            return thunkAPI.rejectWithValue(this.errorMessage(error))
         }
      }),
      reducer(builder:ReducersServiceType){
         builder.addCase(this.api.pending,(state)=>{
            state.getProductNotInCollection.isLoading = true
         })
         builder.addCase(this.api.fulfilled,(state,action)=>{
            state.getProductNotInCollection.isLoading = false
            state.getProductNotInCollection.data = action.payload.data.result
            state.getProductNotInCollection.totalPages = action.payload.data.totalPages
            state.getProductNotInCollection.currPage = action.payload.currPage
         })
         builder.addCase(this.api.rejected,(state)=>{
            state.getProductNotInCollection.isLoading = false
         })
      }
   }
   private slice = createSlice({
      name: "AdminCollectionService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getCollection.reducer(builder);
         this.createCollection.reducer(builder);
         this.delateCollections.reducer(builder);
         this.getSingleCollection.reducer(builder);
         this.updateCollection.reducer(builder);
         this.fetchCollectionProduct.reducers(builder);
         this.removeProductFromCollections.reducers(builder);
         this.createCollectionProduct.reducers(builder);
         this.getProductNotInCollection.reducer(builder);
      },
   });
   public actions = this.slice.actions;
   public reducer = this.slice.reducer;
}

export const adminCollectionService = new AdminCollectionService();
export const adminCollectionActions = adminCollectionService.actions;
export const adminCollectionReducer = adminCollectionService.reducer;
