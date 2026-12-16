import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import HttpInterceptor from "@/libs/interceptors/http.interceptor";

// Menu Types
export interface MenuItemData {
  id: string;
  name: string;
  url?: string;
  type: 'category' | 'page' | 'custom';
  uuid: string;
  children: MenuItemData[];
}

export interface CategoryMenuItem {
  value: string; // uuid
  label: string;
  path?: { name: string }[];
}

export interface CmsPageMenuItem {
  value: string; // uuid
  label: string;
  urlKey?: string;
}

export interface MenuSourcesResponse {
  categories: CategoryMenuItem[];
  cmsPages: CmsPageMenuItem[];
}

const initialState = {
  getMenuSources: {
    isLoading: true,
    categories: [] as CategoryMenuItem[],
    cmsPages: [] as CmsPageMenuItem[],
  },
  resolveMenuUrls: {
    isLoading: false,
    data: [] as MenuItemData[],
  },
};

type ReducerType = ActionReducerMapBuilder<typeof initialState>;

class AdminMenuService extends HttpInterceptor {
  // Get data sources for menu creation (categories + CMS pages)
  getMenuSources = {
    api: createAsyncThunk("getMenuSources", async (_, thunkAPI) => {
      try {
        // Get categories
        const categoriesResponse = await this.admin.get('/categories?includeInNav=true');
        const cmsResponse = await this.admin.get('/cms-pages');
        
        const categories: CategoryMenuItem[] = categoriesResponse.data?.data?.categories?.map((cat: any) => ({
          value: cat.uuid,
          label: cat.CategoryDescription?.name || cat.name,
          path: cat.path || [{ name: cat.CategoryDescription?.name || cat.name }]
        })) || [];

        const cmsPages: CmsPageMenuItem[] = cmsResponse.data?.data?.pages?.map((page: any) => ({
          value: page.uuid,
          label: page.CmsPageDescription?.name || page.name,
          urlKey: page.CmsPageDescription?.urlKey || page.urlKey
        })) || [];

        return { categories, cmsPages };
      } catch (error) {
        return thunkAPI.rejectWithValue(this.errorMessage(error));
      }
    }),
    reducer(builder: ReducerType) {
      builder.addCase(this.api.pending, (state) => {
        state.getMenuSources.isLoading = true;
      });
      builder.addCase(this.api.fulfilled, (state, action) => {
        state.getMenuSources.isLoading = false;
        state.getMenuSources.categories = action.payload.categories;
        state.getMenuSources.cmsPages = action.payload.cmsPages;
      });
      builder.addCase(this.api.rejected, (state) => {
        state.getMenuSources.isLoading = false;
        state.getMenuSources.categories = [];
        state.getMenuSources.cmsPages = [];
      });
    },
  };

  // Resolve menu URLs (converts UUIDs to actual URLs)
  resolveMenuUrls = {
    api: createAsyncThunk("resolveMenuUrls", async (menus: MenuItemData[], thunkAPI) => {
      try {
        const { data } = await this.admin.post("/menu/resolve-urls", { menus });
        return data.data || [];
      } catch (error) {
        return thunkAPI.rejectWithValue(this.errorMessage(error));
      }
    }),
    reducer(builder: ReducerType) {
      builder.addCase(this.api.pending, (state) => {
        state.resolveMenuUrls.isLoading = true;
      });
      builder.addCase(this.api.fulfilled, (state, action) => {
        state.resolveMenuUrls.isLoading = false;
        state.resolveMenuUrls.data = action.payload;
      });
      builder.addCase(this.api.rejected, (state) => {
        state.resolveMenuUrls.isLoading = false;
        state.resolveMenuUrls.data = [];
      });
    },
  };

  private slice = createSlice({
    name: "AdminMenuService",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      this.getMenuSources.reducer(builder);
      this.resolveMenuUrls.reducer(builder);
    },
  });

  public actions = this.slice.actions;
  public reducer = this.slice.reducer;
}

export const adminMenuService = new AdminMenuService();
export const adminMenuActions = adminMenuService.actions;
export const adminMenuReducer = adminMenuService.reducer;
