import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IPaymentMethods } from "../types/user-payment.type";
import { MakePaymentDTO } from "../dtos/user-payment.dto";

const initialState = {
   getPaymentMethods: {
      isLoading: true,
      data: [] as IPaymentMethods[],
   },
   makePayment: {
      isLoading: false,
   },
};

type IBuilder = ActionReducerMapBuilder<typeof initialState>;
class UserPaymentService extends HttpInterceptor {
   getPaymentMethods = {
      api: createAsyncThunk("!getPaymentMethods", async (_, thunkAPI) => {
         try {
            const { data } = await this.user.get("/customer/payments/methods");
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.getPaymentMethods.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getPaymentMethods.isLoading = false;
            state.getPaymentMethods.data = action.payload?.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getPaymentMethods.isLoading = false;
            state.getPaymentMethods.data = [];
         });
      },
   };

   makePayment = {
      api: createAsyncThunk("makePayment", async (body: MakePaymentDTO, thunkAPI) => {
         try {
            const method = body.paymentMethod;
            const { data: orderRes } = await this.user.post("/customer/orders/create-order", body);
            const { data } = await this.user.post(`/customer/payments/make-payment/${method}`, {
               orderId: orderRes.data?.id,
            });
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.makePayment.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.makePayment.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.makePayment.isLoading = false;
         });
      },
   };

   private slice = createSlice({
      name: "UserPaymentService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getPaymentMethods.reducer(builder);
         this.makePayment.reducer(builder);
      },
   });
   public reducer = this.slice.reducer;
   public actions = this.slice.actions;
}

export const userPaymentService = new UserPaymentService();
export const userPaymentReducer = userPaymentService.reducer;
export const userPaymentAction = userPaymentService.actions;
