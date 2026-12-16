import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ICustomerAddress } from "../types/user-address.type";
import { CheckShippingAddressDTO, CreateAddressDTO } from "../dtos/address.dto";

const initialState = {
   userAddressActionId: null as null | string,
   getAddress: {
      isLoading: true,
      data: [] as ICustomerAddress[],
   },
   updateAddress: {
      isLoading: false,
   },
   setDefaultAddress: {
      isLoading: false,
   },
   createAddress: {
      isLoading: false,
   },
   checkShippingAddress: {
      isLoading: false,
   },
   deleteCustomerAddress: {
      isLoading: false,
   },
};

type IBuilder = ActionReducerMapBuilder<typeof initialState>;

class UserAddressService extends HttpInterceptor {
   getAddress = {
      api: createAsyncThunk("!getAddress*", async (_, thunkAPI) => {
         try {
            const { data } = await this.user.get("/customer/address");
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.getAddress.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getAddress.isLoading = false;
            state.getAddress.data = action.payload.data || [];
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getAddress.isLoading = false;
            state.getAddress.data = [];
         });
      },
   };

   updateAddress = {
      api: createAsyncThunk("updateAddress", async (body: ICustomerAddress, thunkAPI) => {
         try {
            const { createdAt, updatedAt, customerId, isDefault, ...payload } = body;
            const { data } = await this.user.patch("/customer/address", payload);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.updateAddress.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.updateAddress.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateAddress.isLoading = false;
         });
      },
   };
   createAddress = {
      api: createAsyncThunk("createAddress", async (body: CreateAddressDTO, thunkAPI) => {
         try {
            const { createdAt, updatedAt, isDefault, id, ...payload } = body;
            const { data } = await this.user.post("/customer/address", payload);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.createAddress.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.createAddress.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createAddress.isLoading = false;
         });
      },
   };
   setDefaultAddress = {
      api: createAsyncThunk("setDefaultAddress", async (id: string, thunkApi) => {
         try {
            const { data } = await this.user.put(`/customer/address/make-default/${id}`);
            return data;
         } catch (error) {
            return thunkApi.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.setDefaultAddress.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.setDefaultAddress.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.setDefaultAddress.isLoading = false;
         });
      },
   };

   checkShippingAddress = {
      api: createAsyncThunk("checkShippingAddress", async (body: CheckShippingAddressDTO, thunkApi) => {
         try {
            const { data } = await this.user.post("/customer/shipping-zone/check-deliverable", body);
            return data;
         } catch (error) {
            return thunkApi.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.checkShippingAddress.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.checkShippingAddress.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.checkShippingAddress.isLoading = false;
         });
      },
   };

   deleteCustomerAddress = {
      api: createAsyncThunk("deleteCustmerAddress", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.user.delete(`/customer/address/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state, action) => {
            state.deleteCustomerAddress.isLoading = true;
            state.userAddressActionId = action.meta.arg;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.deleteCustomerAddress.isLoading = false;
            state.userAddressActionId = null;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.deleteCustomerAddress.isLoading = false;
            state.userAddressActionId = null;
         });
      },
   };

   private slice = createSlice({
      name: "UserAddressService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.getAddress.reducer(builder);
         this.updateAddress.reducer(builder);
         this.setDefaultAddress.reducer(builder);
         this.checkShippingAddress.reducer(builder);
         this.deleteCustomerAddress.reducer(builder);
         this.createAddress.reducer(builder);
      },
   });
   public reducer = this.slice.reducer;
   public actions = this.slice.actions;
}

export const userAddressService = new UserAddressService();
export const userAddressReducer = userAddressService.reducer;
export const userAddressAction = userAddressService.actions;
