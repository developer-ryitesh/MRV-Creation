import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { IPagination } from "@/types";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IOrder, IShipment } from "../types/admin-order.type";
import { ICreateShipmentDTO, IUpdateShipmentDTO } from "../dtos/order.dto";

const initialState = {
   getOrders: {
      isLoading: true,
      data: [] as any[],
      pagination: null as null | IPagination,
   },
   getAdminSingleOrders: {
      isLoading: true,
      data: null as null | IOrder & {timeline:{order:{active:string[],next:string[]}}},
   },
   updateAdminMultipleStatus: {
      isLoading: false,
   },
   cancelAdminOrder: {
      isLoading: true,
      data: null as null | any,
   },
   getOrderByCustomerId: {
      isLoading: true,
      data: null as null | [] as any[],
   },
   getOrderShipment: {
      isLoading: true,
      data: null as null | IShipment,
   },
   createShipment: {
      isLoading: false,
   },
   updateShipment: {
      isLoading: false,
   },
};

type BuilderType = ActionReducerMapBuilder<typeof initialState>;
class AdminOrderService extends HttpInterceptor {
   getOrders = {
      api: createAsyncThunk("!getOrders", async (query: string | undefined = "", thunkAPI) => {
         try {
            const queryString = query ? "?" + query : "";
            const { data } = await this.admin.get(`/admin/orders/all-orders${queryString}`);
            return data.data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: BuilderType) {
         builder.addCase(this.api.pending, (state) => {
            state.getOrders.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getOrders.isLoading = false;
            state.getOrders.data = action.payload.orders;
            state.getOrders.pagination = action.payload;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getOrders.isLoading = false;
            state.getOrders.data = [];
            state.getOrders.pagination = null;
         });
      },
   };

   getAdminSingleOrders = {
      api: createAsyncThunk("!getAdminSingleOrders", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`/customer/orders/by-id/${id}`);
            return data.data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: BuilderType) {
         builder.addCase(this.api.pending, (state) => {
            state.getAdminSingleOrders.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getAdminSingleOrders.isLoading = false;
            state.getAdminSingleOrders.data = action.payload;
            
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getAdminSingleOrders.isLoading = false;
            state.getAdminSingleOrders.data = null;
         });
      },
   };

   updateAdminOrderStatus = {
      api: createAsyncThunk("!updateAdminOrderStatus", async (body: { status: string; ids: string[] }, thunkAPI) => {
         try {
            const { data } = await this.admin.patch(`/admin/orders/update-order-status`, body);
            thunkAPI.dispatch(this.getOrders.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: BuilderType) {
         builder.addCase(this.api.pending, (state) => {
            state.updateAdminMultipleStatus.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.updateAdminMultipleStatus.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateAdminMultipleStatus.isLoading = false;
         });
      },
   };
   cancelAdminOrder = {
      api: createAsyncThunk("cancelAdminOrder", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.admin.put(`/customer/orders/cancel-order/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: BuilderType) {
         builder.addCase(this.api.pending, (state) => {
            state.cancelAdminOrder.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.cancelAdminOrder.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.cancelAdminOrder.isLoading = false;
         });
      },
   };
   getOrderByCustomerId = {
      api: createAsyncThunk("getOrderByCustomerId", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`/admin/orders/by-customer-id/${id}`);

            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: BuilderType) {
         builder.addCase(this.api.pending, (state) => {
            state.getOrderByCustomerId.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getOrderByCustomerId.isLoading = false;
            state.getOrderByCustomerId.data = action.payload.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getOrderByCustomerId.isLoading = false;
            state.getOrderByCustomerId.data = [];
         });
      },
   };

   getOrderShipment = {
      api: createAsyncThunk("!getOrderShipment", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`/admin/orders/shipment/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: BuilderType) {
         builder.addCase(this.api.pending, (state) => {
            state.getOrderShipment.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getOrderShipment.isLoading = false;
            state.getOrderShipment.data = action.payload.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getOrderShipment.isLoading = true;
         });
      },
   };

   createShipment = {
      api: createAsyncThunk("createShipment", async (body:ICreateShipmentDTO , thunkAPI) => {
         try {
            const { data } = await this.admin.post(`/admin/orders/shipment`, body);

            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: BuilderType) {
         builder.addCase(this.api.pending, (state) => {
            state.createShipment.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.createShipment.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createShipment.isLoading = true;
         });
      },
   };

   updateShipment = {
      api: createAsyncThunk("updateShipment", async (req:IUpdateShipmentDTO, thunkAPI) => {
         try {
            const {id,...rest} = req
            const { data } = await this.admin.patch(`/admin/orders/shipment/${id}`, {...rest});

            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: BuilderType) {
         builder.addCase(this.api.pending, (state) => {
            state.updateShipment.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.updateShipment.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateShipment.isLoading = true;
         });
      },
   };

   private slice = createSlice({
      name: "AdminOrderService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getOrders.reducer(builder);
         this.getAdminSingleOrders.reducer(builder);
         this.updateAdminOrderStatus.reducer(builder);
         this.getOrderByCustomerId.reducer(builder);
         this.getOrderShipment.reducer(builder);
         this.createShipment.reducer(builder);
         this.updateShipment.reducer(builder);
      },
   });
   public actions = this.slice.actions;
   public reducer = this.slice.reducer;
}

export const adminOrderService = new AdminOrderService();
export const adminOrderActions = adminOrderService.actions;
export const adminOrderReducer = adminOrderService.reducer;
