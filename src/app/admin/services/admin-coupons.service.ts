import HttpInterceptor from "@/libs/interceptors/http.interceptor";
import { Coupon, CouponResponse } from "@/app/admin/types/admin-coupons.type";
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const ALLOWED_DISCOUNT_TYPES = [
   "fixed_discount_to_entire_order",
   "percentage_discount_to_entire_order",
   "fixed_discount_to_specific_products",
   "percentage_discount_to_specific_products",
   "buy_x_get_y",
] as const;

const toNum = (v: any, fallback = 0) => {
   const n = Number(v);
   return Number.isFinite(n) ? n : fallback;
};

const toISO = (v: any) => {
   if (!v) return undefined;
   const d = new Date(v);
   return isNaN(d.getTime()) ? undefined : d.toISOString();
};

const toStringArray = (arr: any): string[] => {
   if (Array.isArray(arr)) {
      return arr.map((x) => (typeof x === "object" && x !== null && "id" in x ? String((x as any).id) : String(x)));
   }
   if (typeof arr === "string") {
      return arr
         .split(",")
         .map((s) => s.trim())
         .filter(Boolean);
   }
   return [];
};

const sanitizeCouponPayload = (raw: any) => {
   let discountType = raw?.discountType;
   if (typeof discountType === "object" && discountType !== null) {
      discountType = discountType.name ?? discountType.value ?? "";
   }
   if (typeof discountType !== "string") discountType = "";
   if (!ALLOWED_DISCOUNT_TYPES.includes(discountType as any)) {
      // choose a sensible default if invalid/missing
      discountType = "fixed_discount_to_entire_order";
   }

   const targetProducts = raw?.targetProducts ?? {};
   const tpProducts = Array.isArray(targetProducts.products) ? targetProducts.products : [];

   const condition = raw?.condition ?? {};
   const condRequired = Array.isArray(condition.requiredProducts) ? condition.requiredProducts : [];

   const userCondition = raw?.userCondition ?? {};

   return {
      status: Boolean(raw?.status),
      description: String(raw?.description ?? ""),
      discountAmount: toNum(raw?.discountAmount),
      freeShipping: Boolean(raw?.freeShipping),
      discountType, // <-- string
      coupon: String(raw?.coupon ?? ""),
      targetProducts: {
         maxQty: toNum(targetProducts?.maxQty),
         products: tpProducts.map((p: any) => ({
            key: p?.key ?? "",
            operator: p?.operator ?? "",
            value: toStringArray(p?.value),
            ...(p?.qty != null ? { qty: toNum(p.qty) } : {}),
         })),
      },
      condition: {
         orderQty: Math.max(0, toNum(condition?.orderQty)),
         orderTotal: Math.max(0, toNum(condition?.orderTotal)),
         requiredProducts: condRequired.map((rp: any) => ({
            key: rp?.key ?? "",
            operator: rp?.operator ?? "",
            value: toStringArray(rp?.value),
            ...(rp?.qty != null ? { qty: toNum(rp.qty) } : {}),
         })),
      },
      userCondition: {
         emails: String(userCondition?.emails ?? ""),
         groups: toStringArray(userCondition?.groups),
         purchased: toNum(userCondition?.purchased),
      },
      buyxGety: Array.isArray(raw?.buyxGety)
         ? raw.buyxGety.map((b: any) => ({
              sku: String(b?.sku ?? ""),
              buyQty: toNum(b?.buyQty),
              getQty: toNum(b?.getQty),
              maxY: toNum(b?.maxY),
              discount: toNum(b?.discount),
           }))
         : [],
      maxUsesTimePerCoupon: toNum(raw?.maxUsesTimePerCoupon),
      maxUsesTimePerCustomer: toNum(raw?.maxUsesTimePerCustomer),
      startDate: toISO(raw?.startDate),
      endDate: toISO(raw?.endDate),
   };
};

const initialState = {
   createCoupon: {
      isLoading: false,
   },
   getAllCoupons: {
      isLoading: true,
      data: [] as CouponResponse["items"],
      pagination: null as CouponResponse["pagination"] | null,
   },
   getCouponById: {
      isLoading: true,
      data: null as Coupon | null,
   },
   updateCoupon: {
      isLoading: false,
      data: null,
   },
   deleteCoupan: {
      isLoading: false,
      data: null,
   },
   updateStatusCoupan: {
      isLoading: false,
      data: null,
   },
};
type ReducersServiceType = ActionReducerMapBuilder<typeof initialState>;

class AdminCouponsService extends HttpInterceptor {
   createCoupon = {
      api: createAsyncThunk("createCoupon", async (payload: any, thunkAPI) => {
         try {
            const clean = sanitizeCouponPayload(payload);
            if ((clean.condition?.orderTotal ?? 0) <= 0) {
               throw new Error("orderTotal must be greater than 0");
            }
            const { data } = await this.admin.post("/admin/coupons", clean);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.createCoupon.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.createCoupon.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.createCoupon.isLoading = false;
         });
      },
   };

   getAllCoupons = {
      api: createAsyncThunk("!getAllCoupons", async (query: string | undefined, thunkAPI) => {
         try {
            const queryString = query ? "?" + query : "";
            const { data } = await this.admin.get(`/admin/coupons/all${queryString}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getAllCoupons.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            const { items, pagination } = action.payload?.data || {};
            state.getAllCoupons.isLoading = false;
            state.getAllCoupons.data = items;
            state.getAllCoupons.pagination = pagination;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getAllCoupons.isLoading = false;
            state.getAllCoupons.data = [];
         });
      },
   };

   getCouponById = {
      api: createAsyncThunk("!getCouponById", async (id: string, thunkAPI) => {
         try {
            const { data } = await this.admin.get(`/admin/coupons/by-id/${id}`);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducers(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.getCouponById.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state, action) => {
            state.getCouponById.isLoading = false;
            state.getCouponById.data = action.payload?.data;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.getCouponById.isLoading = false;
            state.getCouponById.data = null;
         });
      },
   };

   updateCoupon = {
      api: createAsyncThunk("updateCoupon", async (body: any, thunkAPI) => {
         try {
            const state: any = thunkAPI.getState();
            const couponId = body?.id || state?.admin?.coupons?.getCouponById?.data?.id;
            const clean = sanitizeCouponPayload({ ...body, id: couponId });

            const { data } = await this.admin.patch("/admin/coupons", clean);
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.updateCoupon.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.updateCoupon.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateCoupon.isLoading = false;
         });
      },
   };

   deleteCoupan = {
      api: createAsyncThunk("deleteCoupan", async (ids: string[], thunkAPI) => {
         try {
            const { data } = await this.admin.delete("/admin/coupons/multiple", {
               data: { ids },
            });
            thunkAPI.dispatch(this.getAllCoupons.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.deleteCoupan.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.deleteCoupan.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.deleteCoupan.isLoading = false;
         });
      },
   };

   updateStatusCoupan = {
      api: createAsyncThunk("updateStatusCoupan", async (body: any, thunkAPI) => {
         try {
            const { data } = await this.admin.patch("/admin/coupons/multiple-status", body);
            thunkAPI.dispatch(this.getAllCoupons.api(""));
            return data;
         } catch (error) {
            return thunkAPI.rejectWithValue(this.errorMessage(error));
         }
      }),
      reducer(builder: ReducersServiceType) {
         builder.addCase(this.api.pending, (state) => {
            state.updateStatusCoupan.isLoading = true;
         });
         builder.addCase(this.api.fulfilled, (state) => {
            state.updateStatusCoupan.isLoading = false;
         });
         builder.addCase(this.api.rejected, (state) => {
            state.updateStatusCoupan.isLoading = false;
         });
      },
   };

   private slice = createSlice({
      name: "AdminCouponsService",
      initialState,
      reducers: {
         setID(state) {
            state.getCouponById.data?.id;
         },
      },
      extraReducers: (builder) => {
         this.createCoupon.reducers(builder);
         this.getAllCoupons.reducers(builder);
         this.getCouponById.reducers(builder);
         this.deleteCoupan.reducer(builder);
         this.updateCoupon.reducer(builder);
         this.updateStatusCoupan.reducer(builder);
      },
   });

   public reducer = this.slice.reducer;
   public actions = this.slice.actions;
}

export const adminCouponsService = new AdminCouponsService();
export const adminCouponsActions = adminCouponsService.actions;
export const adminCouponsReducer = adminCouponsService.reducer;
