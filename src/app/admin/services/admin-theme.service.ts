import { IAdminTheme } from "@/app/admin/types/admin-theme.type";
import HttpInterceptor from "@/libs/interceptors/http.interceptor";

import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
   createTheme: {
      isLoading: false,
      
   },
   getAllTheme: {
      isLoading: true,
      data: [] as IAdminTheme[],
     
   },
   updateTheme: {
      isLoading: false,
      data: {} as IAdminTheme | null,
   },
   activateTheme: {
      isLoading: false,
      data: {} as IAdminTheme | null,
   },
};

type ReducerType = ActionReducerMapBuilder<typeof initialState>;

class AdminTheme extends HttpInterceptor {
   createTheme = {
      api: createAsyncThunk("createCustomTheme", async (body: any, thunkAPI) => {
         try {
            const { data } = await this.admin.post("/admin/theme", body);
            return { data };
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.createTheme.api.pending, (state) => {
            state.createTheme.isLoading = true;
         });
         builder.addCase(this.createTheme.api.fulfilled, (state, action) => {
            state.createTheme.isLoading = false;
            
         });
         builder.addCase(this.createTheme.api.rejected, (state) => {
            state.createTheme.isLoading = false;

         });
      },
   };

   getAllTheme = {
      api: createAsyncThunk("!getAllThemes", async (_, thunkAPI) => {
         try {
            const { data } = await this.admin.get("/admin/theme");

            return data;
         } catch (error: any) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.getAllTheme.api.pending, (state) => {
            state.getAllTheme.isLoading = true;
         });
         builder.addCase(this.getAllTheme.api.fulfilled, (state, action) => {
            state.getAllTheme.isLoading = false;
            state.getAllTheme.data = action.payload.data || [];
          
         });
         builder.addCase(this.getAllTheme.api.rejected, (state) => {
            state.getAllTheme.isLoading = false;
            state.getAllTheme.data = [];
           
         });
      },
   };

   updateTheme = {
      api: createAsyncThunk("updateThemes", async ({ body, id }: { body: any; id: string }, thunkAPI) => {
         try {
            const { data } = await this.admin.patch(`/admin/theme/${id}`, body);

            return data;
         } catch (error: any) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.updateTheme.api.pending, (state) => {
            state.updateTheme.isLoading = true;
         });
         builder.addCase(this.updateTheme.api.fulfilled, (state, action) => {
            state.updateTheme.isLoading = false;
            state.updateTheme.data = action.payload.data;
         });
         builder.addCase(this.updateTheme.api.rejected, (state) => {
            state.updateTheme.isLoading = false;
            state.updateTheme.data = null;
         });
      },
   };

   activateTheme = {
      api: createAsyncThunk("activateTheme", async ({ id }: { id: string }, thunkAPI) => {
         try {
            const { data } = await this.admin.patch(`/admin/theme/activate/${id}`);

            return data;
         } catch (error: any) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.activateTheme.api.pending, (state) => {
            state.activateTheme.isLoading = true;
         });
         builder.addCase(this.activateTheme.api.fulfilled, (state, actions) => {
            (state.activateTheme.isLoading = false), (state.activateTheme.data = actions.payload.data);
         });
         builder.addCase(this.activateTheme.api.rejected, (state) => {
            state.activateTheme.isLoading = false;
            state.activateTheme.data = null;
         });
      },
   };

   private slice = createSlice({
      name: "AdminThemeService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.createTheme.reducer(builder);
         this.getAllTheme.reducer(builder);
         this.updateTheme.reducer(builder);
         this.activateTheme.reducer(builder);
      },
   });
   public actions = this.slice.actions;
   public reducer = this.slice.reducer;
}

export const adminThemeService = new AdminTheme();
export const adminThemeActions = adminThemeService.actions;
export const adminThemeReducer = adminThemeService.reducer;
