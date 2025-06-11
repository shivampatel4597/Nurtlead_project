import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

export const login = createAsyncThunk("login", async({login_details})=>{
    const res = await axiosInstance.post("auth/user_login",login_details )
       console.log(res.data)
       localStorage.setItem("access_token", res.data.token)
       return res.data
})

export const logout = createAsyncThunk("logout", async()=>{
  localStorage.removeItem("access_token")
  return {token:null}
})



export const authSlice = createSlice({
     name:"auth",
    initialState :{
      access_token :null || localStorage.getItem("access_token")
    },

    reducers: {},
    extraReducers :(builder)=>{
        builder
        .addCase(login.fulfilled, (state, action)=>{
         state.access_token = action.payload.token
        })

        .addCase(logout.fulfilled, (state, action)=>{
            state.access_token = null
        })
    }

})

export default authSlice.reducer
