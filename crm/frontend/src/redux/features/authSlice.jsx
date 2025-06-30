import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

// ------------------ LOGIN ------------------
export const login = createAsyncThunk("login", async ({ login_details }, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.post("auth/user_login", login_details);

    // Save to localStorage
    localStorage.setItem("access_token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: "Login failed" });
  }
});

// ------------------ LOGOUT ------------------
export const logout = createAsyncThunk("logout", async () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("user"); // ✅ Clear role too
  return { token: null };
});

const storedUser = localStorage.getItem("user")
const parsedUser = storedUser? JSON.parse(storedUser) :null


// ------------------ AUTH SLICE ------------------
export const authSlice = createSlice({
  name: "auth",
  initialState: {
    access_token: localStorage.getItem("access_token") || null,
  role:  parsedUser?.role || null, // ✅ Load from localStorage
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.access_token = action.payload.token;
        state.role = action.payload.user.role; // ✅ Store role in Redux
      })

      .addCase(logout.fulfilled, (state) => {
        state.access_token = null;
        state.role = null; // ✅ Clear from Redux
      });
  },
});

export default authSlice.reducer;
