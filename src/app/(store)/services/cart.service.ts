import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "@/libs/redux/store";
import { ICart } from "../types/cart.type";
import { addCartTokenAction, getCartTokenAction } from "../actions/cart-token.action";
import { AddToCartDTO, CreateCartAddressDTO, UpdateToCartDTO } from "../dtos/cart.dto";

const initialState = {
   cardActionId: null as null | string,
   addToCart: {
      isLoading: false,
   },
   getToCart: {
      isLoading: true,
      data: null as ICart | null,
   },
   removeToCart: {
      isLoading: false,
   },
   updateToCart: {
      isLoading: false,
   },
   createCartAddress: {
      isLoading: false,
   },
};

type IBuilder = ActionReducerMapBuilder<typeof initialState>;
class CartService extends HttpInterceptor {
   private getCartHeaders = async (thunkAPI: any) => {
      const token = await getCartTokenAction();
      const rootState = thunkAPI.getState() as RootState;

      const id = rootState?.user?.auth?.userSession?.data?.id || null;
      const headers: any = {};
      if (id) {
         headers.customer_id = id;
      } else {
         if (token) headers.cart_token = token;
      }
      return headers;
   };

   addToCart = {
      api: createAsyncThunk("addToCart", async (body: AddToCartDTO, thunkAPI) => {
         try {
            const headers = await this.getCartHeaders(thunkAPI);
            const hasAnyHeaders = Boolean(Object.keys(headers)?.length);
            const { data } = await this.axios.post("/customer/cart/add-to-cart", body, {
               headers: hasAnyHeaders ? headers : {},
            });
            await addCartTokenAction(data?.data?.cartToken);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state, action) => {
            state.addToCart.isLoading = true;
            state.cardActionId = action.meta.arg?.productId;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.addToCart.isLoading = false;
            state.cardActionId = null;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.addToCart.isLoading = false;
            state.cardActionId = null;
         });
      },
   };

   getToCart = {
      api: createAsyncThunk("!getToCart", async (_, thunkAPI) => {
         try {
            const headers = await this.getCartHeaders(thunkAPI);
            const { data } = await this.axios.get("/customer/cart", {
               headers,
            });
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.getToCart.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getToCart.isLoading = false;
            state.getToCart.data = action.payload?.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getToCart.isLoading = false;
         });
      },
   };

   removeToCart = {
      api: createAsyncThunk("removeToCart", async (id: string, thunkAPI) => {
         try {
            const headers = await this.getCartHeaders(thunkAPI);
            const { data } = await this.axios.delete("/customer/cart/remove-from-cart", {
               data: { itemId: id },
               headers,
            });
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state, action) => {
            state.removeToCart.isLoading = true;
            state.cardActionId = action.meta.arg;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.removeToCart.isLoading = false;
            state.cardActionId = null;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.removeToCart.isLoading = false;
            state.cardActionId = null;
         });
      },
   };

   updateToCart = {
      api: createAsyncThunk("updateToCart", async (body: UpdateToCartDTO, thunkAPI) => {
         try {
            const headers = await this.getCartHeaders(thunkAPI);
            const { data } = await this.axios.put("/customer/cart/update-qty", body, {
               headers,
            });
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state, action) => {
            state.updateToCart.isLoading = true;
            state.cardActionId = action.meta.arg.itemId;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.updateToCart.isLoading = false;
            state.cardActionId = null;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateToCart.isLoading = false;
            state.cardActionId = null;
         });
      },
   };

   createCartAddress = {
      api: createAsyncThunk("createCartAddress", async (body: CreateCartAddressDTO, thunkAPI) => {
         try {
            const { data } = await this.user.post("/customer/cart/create-address", body);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: IBuilder) {
         builder.addCase(this.api.pending, (state) => {
            state.createCartAddress.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.createCartAddress.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createCartAddress.isLoading = false;
         });
      },
   };

   private slice = createSlice({
      name: "CartService",
      initialState,
      reducers: {
         setCart(state, action) {
            state.getToCart.data = action.payload;
         },
      },
      extraReducers: (builder) => {
         this.addToCart.reducer(builder);
         this.getToCart.reducer(builder);
         this.removeToCart.reducer(builder);
         this.updateToCart.reducer(builder);
         this.createCartAddress.reducer(builder);
      },
   });
   actions = this.slice.actions;
   reducer = this.slice.reducer;
}

export const cartService = new CartService();
export const cartActions = cartService.actions;
export const cartReducer = cartService.reducer;
