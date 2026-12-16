import { IPagination } from "@/types";
import { IWidget } from "@/app/admin/types/admin-widget.type";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import HttpInterceptor from "@/libs/interceptors/http.interceptor";

const initialState = {
   getWidgets: {
      isLoading: true,
      data: [] as IWidget[],
      pagination: null as null | IPagination,
   },
   createWidget: {
      isLoading: false,
   },
   getWidgetById: {
      isLoading: true,
      data: null as IWidget | null,
   },
   deleteWidget: {
      isLoading: false,
      data: null,
   },
   updateStatusWidget: {
      isLoading: false,
      data: null,
   },
   updateWidget: {
      isLoading: false,
   },
};

type ReducerType = ActionReducerMapBuilder<typeof initialState>;

class AdminWidgetService extends HttpInterceptor {
   // GET WIDGETS
   getWidgets = {
      api: createAsyncThunk("!getWidgets", async (query: string = "", thunkAPI) => {
         try {
            const queryStr = query ? "?" + query : "";
            const { data } = await this.admin.get(`/admin/widgets${queryStr}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.getWidgets.api.pending, (state) => {
            state.getWidgets.isLoading = true;
         });
         builder.addCase(this.getWidgets.api.fulfilled, (state, action) => {
            state.getWidgets.isLoading = false;
            state.getWidgets.data = action.payload?.data || [];
            state.getWidgets.pagination = {
               total: action.payload?.data?.totalCount || 0,
               totalPages: action.payload?.data?.totalPages || 0,
               page: action.payload?.data?.currentPage || 1,
               limit: action.payload?.data?.limit || 10,
            };
         });
         builder.addCase(this.getWidgets.api.rejected, (state) => {
            state.getWidgets.isLoading = false;
            state.getWidgets.data = [];
         });
      },
   };

   // CREATE WIDGET
   createWidget = {
      api: createAsyncThunk("createWidget", async (payload: any, thunkAPI) => {
         try {
            const { data } = await this.admin.post("/admin/widgets", payload);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.createWidget.api.pending, (state) => {
            state.createWidget.isLoading = true;
         });
         builder.addCase(this.createWidget.api.fulfilled, (state) => {
            state.createWidget.isLoading = false;
         });
         builder.addCase(this.createWidget.api.rejected, (state) => {
            state.createWidget.isLoading = false;
         });
      },
   };

   // GET WIDGET BY ID
   getWidgetById = {
      api: createAsyncThunk("!getWidgetById", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`/admin/widgets/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.getWidgetById.api.pending, (state) => {
            state.getWidgetById.isLoading = true;
         });
         builder.addCase(this.getWidgetById.api.fulfilled, (state, action) => {
            state.getWidgetById.isLoading = false;
            state.getWidgetById.data = action.payload?.data;
         });
         builder.addCase(this.getWidgetById.api.rejected, (state) => {
            state.getWidgetById.isLoading = false;
            state.getWidgetById.data = null;
         });
      },
   };

   // DELETE WIDGET
   deleteWidget = {
      api: createAsyncThunk("deleteWidget", async (ids: string[], thunkAPI) => {
         try {
            const { data } = await this.admin.delete("/admin/widgets/delete-multiple", {
               data: { ids },
            });
            thunkAPI.dispatch(this.getWidgets.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.deleteWidget.api.pending, (state) => {
            state.deleteWidget.isLoading = true;
         });
         builder.addCase(this.deleteWidget.api.fulfilled, (state) => {
            state.deleteWidget.isLoading = false;
         });
         builder.addCase(this.deleteWidget.api.rejected, (state) => {
            state.deleteWidget.isLoading = false;
         });
      },
   };

   // UPDATE STATUS MULTIPLE WIDGETS
   updateStatusWidget = {
      api: createAsyncThunk("updateStatusWidget", async (body: any, thunkAPI) => {
         try {
            const { data } = await this.admin.patch("/admin/widgets/update-multiple-status", body);
            thunkAPI.dispatch(this.getWidgets.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.updateStatusWidget.api.pending, (state) => {
            state.updateStatusWidget.isLoading = true;
         });
         builder.addCase(this.updateStatusWidget.api.fulfilled, (state) => {
            state.updateStatusWidget.isLoading = false;
         });
         builder.addCase(this.updateStatusWidget.api.rejected, (state) => {
            state.updateStatusWidget.isLoading = false;
         });
      },
   };

   // UPDATE SINGLE WIDGET
   updateWidget = {
      api: createAsyncThunk("updateWidget", async (body: any, thunkAPI) => {
         try {
            const { data } = await this.admin.patch(`/admin/widgets`, body);
            thunkAPI.dispatch(this.getWidgets.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer: (builder: ReducerType) => {
         builder.addCase(this.updateWidget.api.pending, (state) => {
            state.updateWidget.isLoading = true;
         });
         builder.addCase(this.updateWidget.api.fulfilled, (state) => {
            state.updateWidget.isLoading = false;
         });
         builder.addCase(this.updateWidget.api.rejected, (state) => {
            state.updateWidget.isLoading = false;
         });
      },
   };

   // SLICE
   private slice = createSlice({
      name: "AdminWidgetService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getWidgets.reducer(builder);
         this.createWidget.reducer(builder);
         this.getWidgetById.reducer(builder);
         this.deleteWidget.reducer(builder);
         this.updateStatusWidget.reducer(builder);
         this.updateWidget.reducer(builder);
      },
   });

   public actions = this.slice.actions;
   public reducer = this.slice.reducer;
}

export const adminWidgetService = new AdminWidgetService();
export const adminWidgetActions = adminWidgetService.actions;
export const adminWidgetReducer = adminWidgetService.reducer;
