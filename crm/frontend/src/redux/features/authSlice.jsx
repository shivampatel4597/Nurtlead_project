import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

export const login = createAsyncThunk("login", async({login_details},{rejectWithValue})=>{
  try{
    const res = await axiosInstance.post("auth/user_login",login_details )
       console.log(res.data)
       localStorage.setItem("access_token", res.data.token)
       console.log(res.data)
       return res.data
  } catch(err){
    return rejectWithValue(err.response.data)
  }
   
})

export const logout = createAsyncThunk("logout", async()=>{
  localStorage.removeItem("access_token")
  return {token:null}
})



export const authSlice = createSlice({
     name:"auth",
    initialState :{
      access_token :localStorage.getItem("access_token")  || null 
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
