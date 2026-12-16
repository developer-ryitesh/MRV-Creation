import HttpInterceptor from "@/libs/interceptors/http.interceptor"
import { ISearchProduct } from "@/app/admin/types/admin-search.type"
import { reducer } from "@dnd-kit/core/dist/store"
import { ActionReducerMapBuilder, createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { stat, Stats } from "fs"
import build from "next/dist/build"

const initialState = {
    SearchProduct:{
        isLoading:false,
        Products: null as null | ISearchProduct[]
    }
}

type ReducerType = ActionReducerMapBuilder<typeof initialState>

class AdminSearch extends HttpInterceptor {
     
   

    search = {
        api: createAsyncThunk("!adminSearch",async(payload:any,thunkAPI)=>{
            try{
                const {data} = await this.admin.get(`/admin/search/${payload}`)
                return data
            }catch(error){
                return thunkAPI.rejectWithValue(this.errorMessage(error));
            }
        }),
        reducer(builder:ReducerType){
            builder.addCase(this.api.pending,(state)=>{
                state.SearchProduct.Products=null
                state.SearchProduct.isLoading=true
            })
            builder.addCase(this.api.fulfilled,(state,action)=>{
                state.SearchProduct.isLoading=false
                state.SearchProduct.Products=action.payload.data
            })
            builder.addCase(this.api.rejected,(state)=>{
                state.SearchProduct.isLoading=false
                state.SearchProduct.Products=null
            })
        }
    }
    private slice = createSlice({
        name:"adminSearch",
        initialState,
        reducers:{

        },
        extraReducers:(builder)=>{
            this.search.reducer(builder)
        }

    })
    
public actions = this.slice.actions;
   public reducer = this.slice.reducer;

}

export const searchAdminNavbar = new AdminSearch();
export const adminSearchAction = searchAdminNavbar.actions;
export const adminSearchReducer = searchAdminNavbar.reducer;