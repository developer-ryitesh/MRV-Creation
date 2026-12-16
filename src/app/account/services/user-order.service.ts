import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IOrder } from "../types/user.order.types";
import { CreateOrderDTO } from "../dtos/order.dto";

const initialState = {
   getOrders: {
      isLoading: true,
      data: [] as IOrder[],
   },
   getSingleOrder: {
      isLoading: true,
      data: null as IOrder | null,
   },
   createOrder: {
      isLoading: false,
   },
};

type IBuilder = ActionReducerMapBuilder<typeof initialState>;
class UserOrderService extends HttpInterceptor {
   createOrder = {
      api: createAsyncThunk("createOrder", async (body: CreateOrderDTO, thunkAPI) => {
         try {
            const { data } = await this.user.post("/customer/orders/create-order", body);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.createOrder.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.createOrder.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createOrder.isLoading = false;
         });
      },
   };

   getOrders = {
      api: createAsyncThunk("!getOrders", async (_, thunkApi) => {
         try {
            const { data } = await this.user.get(`/customer/orders/by-customer-id`);
            return data;
         } catch (error) {
            return thunkApi.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.getOrders.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getOrders.isLoading = false;
            state.getOrders.data = action.payload.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getOrders.isLoading = false;
            state.getOrders.data = [] as IOrder[];
         });
      },
   };

   getSingleOrder = {
      api: createAsyncThunk("!getSingleOrder", async (id: string, thunkApi) => {
         try {
            const { data } = await this.user.get(`/customer/orders/by-id/${id}`);
            return data;
         } catch (error) {
            return thunkApi.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.getSingleOrder.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getSingleOrder.isLoading = false;
            state.getSingleOrder.data = action.payload.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getSingleOrder.isLoading = false;
            state.getSingleOrder.data = null;
         });
      },
   };

   private slice = createSlice({
      name: "UserOrderService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getOrders.reducer(builder);
         this.createOrder.reducer(builder);
         this.getSingleOrder.reducer(builder);
      },
   });
   public reducer = this.slice.reducer;
   public actions = this.slice.actions;
}

export const userOrderService = new UserOrderService();
export const userOrderReducer = userOrderService.reducer;
export const userOrderAction = userOrderService.actions;
