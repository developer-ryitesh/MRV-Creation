import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ICategory } from "../types/category.type";

const initialState = {
   getCategoryById: {
      loading: true,
      data: null,
   },
   getCategoryBySlug: {
      loading: true,
      data: null as ICategory | null,
   },
};

type Builder = ActionReducerMapBuilder<typeof initialState>;
class CategoryService extends HttpInterceptor {
   getCategoryById = {
      api: createAsyncThunk("!getCategoryById", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.axios.get(`/category/by-id/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: Builder) {
         builder.addCase(this.api.pending, (state) => {
            state.getCategoryById.loading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getCategoryById.loading = false;
            state.getCategoryById.data = action.payload?.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getCategoryById.loading = false;
            state.getCategoryById.data = null;
         });
      },
   };

   getCategoryBySlug = {
      api: createAsyncThunk("!getCategoryBySlug", async (slug: string, thunkAPI) => {
         try {
            const { data } = await this.axios.get(`/category/${slug}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: Builder) {
         builder.addCase(this.api.pending, (state) => {
            state.getCategoryBySlug.loading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getCategoryBySlug.loading = false;
            state.getCategoryBySlug.data = action.payload?.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getCategoryBySlug.loading = false;
            state.getCategoryBySlug.data = null;
         });
      },
   };

   private slice = createSlice({
      name: "ProductsService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getCategoryById.reducer(builder);
         this.getCategoryBySlug.reducer(builder);
      },
   });

   reducer = this.slice.reducer;
   actions = this.slice.actions;
}

export const categoryService = new CategoryService();
export const categoryReducer = categoryService.reducer;
export const categoryActions = categoryService.actions;
