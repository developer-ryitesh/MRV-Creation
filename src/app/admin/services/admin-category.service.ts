import AdminFileUpload from "@/libs/admin-file-uploader/admin-file-uploader";
import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ICategory } from "@/app/admin/types/admin-category.type";
import { IPagination } from "@/types";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
   createCategory: {
      isLoading: false,
   },
   fetchCategories: {
      isLoading: true,
      data: [] as ICategory[],
      pagination: null as null | IPagination,
   },
   updateCategory: {
      isLoading: false,
   },
   deleteMultipleCategory: {
      isLoading: false,
   },
   singleCategory: {
      isLoading: true,
      data: null as null | ICategory,
   },
   createCategoryProduct: {
      isLoading: false,
   },
   fetchCategoryProduct: {
      isLoading: true,
      data: [] as any[],
      totalPages: 0,
      currPage: 0,
   },
   removeCategoryProduct: {
      isLoading: false,
   },
   getProductNotInCategory: {
      isLoading:false,
      data: [] as any,
      totalPages:0,
      currPage:0
   }
};
type ReducersServiceType = ActionReducerMapBuilder<typeof initialState>;

class AdminCategoryService extends HttpInterceptor {
   getCategoriesTree = {
      api: createAsyncThunk("!getCategoriesTree", async (_, thunkAPI) => {
         try {
            const { data } = await this.admin.get("/category");
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
   };
   createCategory = {
      api: createAsyncThunk("createCategory", async (category: any, thunkAPI) => {
         try {
            const files = category?.categoryDescription?.image;
            const res = await new AdminFileUpload().categoryImageUpload(files);
            if (res) {
               category.categoryDescription.image = res;
            }
            const { data } = await this.admin.post("/admin/category", category);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.createCategory.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.createCategory.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createCategory.isLoading = false;
         });
      },
   };

   fetchCategoryProduct = {
      api: createAsyncThunk("!fetchCategoryProducts", async ({ categoryId, page,search }: { categoryId: string; page: string,search?:string }, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`admin/product-category/${categoryId}/create-product-category?page=${page}&search=${search?search:""}`);

            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.fetchCategoryProduct.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.fetchCategoryProduct.isLoading = false
            state.fetchCategoryProduct.data = action.payload.data.result;
            state.fetchCategoryProduct.totalPages = action.payload.data.totalPages;
            state.fetchCategoryProduct.currPage = action.payload.data.currPage || 0;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.fetchCategoryProduct.isLoading = false;
         });
      },
   };
   removeProductFromCategory = {
      api: createAsyncThunk("removeProductFromCategory", async ({ categoryId, productId }: { categoryId: string; productId: string }, thunkAPI) => {
         try {
            const { data } = await this.admin.patch(`admin/product-category/${categoryId}/create-product-category`, { productId });
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.removeCategoryProduct.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.removeCategoryProduct.isLoading = false;
         });

         builder.addCase(this.api.rejected, (state) => {
            state.removeCategoryProduct.isLoading = false;
         });
      },
   };

   createCategoryProduct = {
      api: createAsyncThunk("createCategoryProduct", async ({ categoryId, productId }: { categoryId: string; productId: string }, thunkAPI) => {
         try {
            const { data } = await this.admin.post(`/admin/product-category/${categoryId}/create-product-category`, { productId });
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.createCategoryProduct.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.createCategoryProduct.isLoading = false;
            state.fetchCategoryProduct.isLoading = true;
            state.fetchCategoryProduct.data.push(action.payload.data);
            state.fetchCategoryProduct.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createCategoryProduct.isLoading = false;
         });
      },
   };

   fetchCategories = {
      api: createAsyncThunk("!fetchCategories", async (query: string | undefined, thunkAPI) => {
         try {
            const queryStr = query ? "?" + query : "";
            const { data } = await this.admin.get(`/category/get-categories${queryStr}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.fetchCategories.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            const { categories, ...rest } = action.payload?.data;
            state.fetchCategories.isLoading = false;
            state.fetchCategories.data = categories || [];
            state.fetchCategories.pagination = rest;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.fetchCategories.isLoading = false;
            state.fetchCategories.data = [];
         });
      },
   };

   deleteMultipleCategory = {
      api: createAsyncThunk("deleteMultipleCategory", async (ids: string[], thunkAPI) => {
         try {
            const { data } = await this.admin.delete(`/admin/category/multiple`, {
               data: { ids },
            });
            thunkAPI.dispatch(this.fetchCategories.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.deleteMultipleCategory.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.deleteMultipleCategory.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.deleteMultipleCategory.isLoading = false;
         });
      },
   };

   updateCategory = {
      api: createAsyncThunk("updateCategory", async (category: any, thunkAPI) => {
         try {
            const files = category?.categoryDescription?.image;
            const res = await new AdminFileUpload().categoryImageUpload(files);
            if (res) {
               category.categoryDescription.image = res;
            }
            const { data } = await this.admin.patch("/admin/category", category);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.updateCategory.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.updateCategory.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateCategory.isLoading = false;
         });
      },
   };

   singleCategory = {
      api: createAsyncThunk("!singleCategory", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`/category/by-id/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),

      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.singleCategory.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.singleCategory.isLoading = false;
            state.singleCategory.data = action.payload.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.singleCategory.isLoading = false;
            state.singleCategory.data = null;
         });
      },
   };

   getProductNotInCategory = {
      api:createAsyncThunk("!getProductNotInCategory",async({categoryId,page,search}:{categoryId:string,page:string,search?:string},thunkApi)=>{
         try{
            const {data } = await this.admin.get(`/admin/product-category/get-product-not-in-category/${categoryId}?page=${page}&search=${search?search:""}`) 

            return data
         }catch(error){
            return thunkApi.rejectWithValue(this.errorMessage(error))
         }
      }),
      reducers(builder : ReducersServiceType) {
         builder.addCase(this.api.pending,(state)=>{
            state.getProductNotInCategory.isLoading = true
         });
         builder.addCase(this.api.fulfilled,(state,action)=>{
            state.getProductNotInCategory.isLoading = false
            state.getProductNotInCategory.data = action.payload.data.result
            state.getProductNotInCategory.totalPages = action.payload.data.totalPages
            state.getProductNotInCategory.currPage = action.payload.currPage
         });
         builder.addCase(this.api.rejected,(state)=>{
            state.getProductNotInCategory.isLoading = false;
         })
      }
   }

   private silce = createSlice({
      name: "adminCategoryService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.createCategory.reducers(builder);
         this.fetchCategories.reducers(builder);
         this.deleteMultipleCategory.reducers(builder);
         this.updateCategory.reducers(builder);
         this.singleCategory.reducers(builder);
         this.createCategoryProduct.reducers(builder);
         this.fetchCategoryProduct.reducers(builder);
         this.removeProductFromCategory.reducers(builder);
         this.getProductNotInCategory.reducers(builder);
      },
   });
   actions = this.silce.actions;
   reducer = this.silce.reducer;
}

export const adminCategoryService = new AdminCategoryService();
export const adminCategoryActions = adminCategoryService.actions;
export const adminCategoryReducer = adminCategoryService.reducer;
