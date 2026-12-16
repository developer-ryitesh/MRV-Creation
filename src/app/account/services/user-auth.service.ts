import { deleteCartTokenAction, getCartTokenAction } from "@/app/(store)/actions/cart-token.action";
import { deleteUserToken, setUserToken } from "@/app/account/actions/user-token.action";
import { IUser } from "@/app/(store)/types/user.type";
import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { UpdateProfileDTO, ForgotPasswordDTO, ResetPasswordDTO, UserLoginDTO, UserRegisterDTO } from "../dtos/auth.dto";

const initialState = {
   forgotPassword: {
      isLoading: false,
   },
   login: {
      isLoading: false,
   },
   register: {
      isLoading: false,
   },
   logout: {
      isLoading: false,
   },
   userSession: {
      isLoading: true,
      data: null as null | IUser,
   },
   resetPassword: {
      isLoading: false,
   },
   updateProfile: {
      isLoading: false,
   },
   updatePassword: {
      isLoading: false,
   },
};
type ReducersServiceType = ActionReducerMapBuilder<typeof initialState>;

class UserAuthService extends HttpInterceptor {
   login = {
      api: createAsyncThunk("login", async (body: UserLoginDTO, thunkAPI) => {
         try {
            const token = await getCartTokenAction();
            const headers = { cart_token: token };
            const { data } = await this.axios.post("/customer/login", body, { headers });
            await setUserToken({ accessUserToken: data.data.authToken });
            await deleteCartTokenAction();
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.login.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.login.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.login.isLoading = false;
         });
      },
   };

   register = {
      api: createAsyncThunk("register", async (body: UserRegisterDTO, thunkAPI) => {
         try {
            const { data } = await this.axios.post("/customer/register", body);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.register.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.register.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.register.isLoading = false;
         });
      },
   };

   userSession = {
      api: createAsyncThunk("!userSession", async (_, thunkAPI) => {
         try {
            const { data } = await this.user.get("/customer/profile");
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ActionReducerMapBuilder<typeof initialState>) {
         builder.addCase(this.api.pending, (state) => {
            state.userSession.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.userSession.isLoading = false;
            state.userSession.data = action.payload.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.userSession.isLoading = false;
            state.userSession.data = null;
         });
      },
   };

   logout = {
      api: createAsyncThunk("logout", async (_, thunkAPI) => {
         try {
            const { data } = await this.user.post("/customer/logout");
            await deleteUserToken();
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.logout.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.logout.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.logout.isLoading = false;
         });
      },
   };

   forgotPassword = {
      api: createAsyncThunk("forgot-password", async (body: ForgotPasswordDTO, thunkAPI) => {
         try {
            const { data } = await this.axios.patch("/customer/forgot-password", body);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.forgotPassword.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.forgotPassword.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.forgotPassword.isLoading = false;
         });
      },
   };

   resetPassword = {
      api: createAsyncThunk("resetPassword", async (body: ResetPasswordDTO, thunkAPI) => {
         try {
            const { data } = await this.axios.patch("/customer/reset-password", body);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.resetPassword.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.resetPassword.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.resetPassword.isLoading = false;
         });
      },
   };

   updateProfile = {
      api: createAsyncThunk("updateUserDestils", async (body: UpdateProfileDTO, thunkApi) => {
         try {
            const { data } = await this.user.put(`/customer`, body);
            return data;
         } catch (error) {
            return thunkApi.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.updateProfile.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.updateProfile.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateProfile.isLoading = false;
         });
      },
   };

   updatePassword = {
      api: createAsyncThunk("updatePassword", async (password: string, thunkApi) => {
         try {
            const { data } = await this.user.put(`/customer/update-password`, { password });
            return data;
         } catch (error) {
            return thunkApi.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.updatePassword.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.updatePassword.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updatePassword.isLoading = false;
         });
      },
   };

   private silce = createSlice({
      name: "UserAuthService",
      initialState,
      reducers: {},
      extraReducers: (builder) => {
         this.login.reducer(builder);
         this.register.reducer(builder);
         this.logout.reducer(builder);
         this.userSession.reducer(builder);
         this.forgotPassword.reducer(builder);
         this.resetPassword.reducer(builder);
         this.updateProfile.reducer(builder);
         this.updatePassword.reducer(builder);
      },
   });
   actions = this.silce.actions;
   reducer = this.silce.reducer;
}

export const userAuthService = new UserAuthService();
export const userAuthActions = userAuthService.actions;
export const userAuthReducer = userAuthService.reducer;
