  // src/features/auth/authSlice.js

  import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
  import axiosInstance from "../../axios_utilities/axios_instance";

import { updateProfile } from "./userSlice";
  // ------------------ LOGIN ------------------
  export const login = createAsyncThunk(
    "auth/login",
    async ({ login_details }, { rejectWithValue }) => {
      try {
      
        const res = await axiosInstance.post("/auth/user_login", login_details);
  
        return res.data
      } catch (err) {
        return rejectWithValue(err.response?.data || { message: "Login failed" });
      }
    }
  );


  // export const googleLogin = createAsyncThunk(
  //   "/auth/google",
  //   async (_, { rejectWithValue }) => {
  //     try {
  //    console.log("making request")
  //       const res = await axiosInstance.get("/auth/google");
  //  console.log(res.data)
  //       return res.data
  //     } catch (err) {
  //       return rejectWithValue(err.response?.data || { message: "Login failed" });
  //     }
  //   }
  // );


  // ------------------ LOGOUT ------------------
  export const logout = createAsyncThunk("auth/logout", async (_, { rejectWithValue }) => {
    try {
  const res =     await axiosInstance.post("/auth/logout");
  console.log(res.data)
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: "Logout failed" });
    }
  });

  export const resetPassword = createAsyncThunk("auth/resetPassword", async({id, token, password}, {rejectWithValue})=>{
    try{
      const res = await axiosInstance.put(`/auth/reset_password?id=${id}&token=${token}`,{password})
      return res.data
    }catch(err){
      return rejectWithValue(err.response?.data || {message:"Password reset failed."})   
    }
  })

  export const forgotpassword = createAsyncThunk("auth/forgotpassword", async({email}, {rejectWithValue})=>{
    try{
      console.log(email)
      const res = await axiosInstance.post("/auth/forgot_password",{email})
      return res.data
    }catch(err){
      return rejectWithValue(err.response?.data || {message:"email sending failed."})   
    }
  })


  // ------------------ FETCH USER (/auth/me) ------------------
  export const fetchUser = createAsyncThunk("auth/me", async (_, { rejectWithValue }) => {
    // console.log("hitting this auth me")
    
    try {   
      const res = await axiosInstance.get("/auth/me"); // ✅ Relies on HttpOnly cookie
      // console.log(res.data)
      return res.data;     
    } catch (err) {
      return rejectWithValue("Not authenticated");
    }
  });


  // ------------------ AUTH SLICE ------------------
  const authSlice = createSlice({
    name: "auth",
    initialState: {
      user: null,
      role: null,
      loading: true, // for handling first-time auth check
      error: null,
      forgotPassword:null
    },

    reducers: {},

    extraReducers: (builder) => {
      builder
        // LOGIN
        .addCase(login.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(login.fulfilled, (state, action) => {
          state.user = action.payload.user_info;
          state.role = action.payload.user_info.role;
          state.loading = false;
        })
        .addCase(login.rejected, (state, action) => {
          state.user = null;
          state.role = null;
          state.loading = false;
          state.error = action.payload?.message || "Login failed";
        })

        // LOGOUT
        .addCase(logout.fulfilled, (state) => {
          state.user = null;
          state.role = null;
          state.loading = false;
          state.error = null;
        })
        .addCase(logout.rejected, (state, action) => {
          state.error = action.payload?.message || "Logout failed";
        })


        // profile update
           .addCase(updateProfile.fulfilled, (state, action) => {
          state.user = action.payload.result;
         
        })

        // // forgotpassword
        //   .addCase(forgotpassword.fulfilled, (state, action) => {
        //     console.log(action.payload.message)
        //     state.forgotPassword = action.payload.message
        // })
      
        //     // password reset succesfully
        //   .addCase(resetPassword.fulfilled, (state, action) => {
        //     console.log(action.payload.message)
        //     state.forgotPassword = action.payload.message
        // })
      

        // FETCH USER (on refresh)
        .addCase(fetchUser.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(fetchUser.fulfilled, (state, action) => {
          state.user = action.payload.user_info;
      state.role = action.payload.user_info.role;
          state.loading = false;
        })
        .addCase(fetchUser.rejected, (state) => {
          state.user = null;
          state.role = null;
          state.loading = false;
        });
    },
  });

  export default authSlice.reducer;
