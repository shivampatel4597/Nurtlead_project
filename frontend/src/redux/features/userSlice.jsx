// src/App/features/userSlice.jsx
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../axios_utilities/axios_instance';

// Async thunks for user
export const fetchUsers = createAsyncThunk('users/all_users', async () => {

  const res = await axiosInstance.get('/users');

  return res.data;

});

export const createUserEmployee = createAsyncThunk('users/create_employee',    async (employeeData, {rejectWithValue}) => {
  try{

   
       const res = await axiosInstance.post('/users/create_employee', employeeData);
       console.log(res.data)
  return res.data;
  }
  catch(err){
    return rejectWithValue(err.response.data)
  }

});
  
export const updateUser = createAsyncThunk(
  'users/update',
  async ({ id, update }, { rejectWithValue }) => {   // ✅ FIXED
    try {
      const res = await axiosInstance.put(`/users/${id}`, update);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);     // ✅ WORKS
    }
  }
);



export const updateProfile = createAsyncThunk('user/updateProfile', async(profileData)=>{

  const res = await axiosInstance.put('/users/update_profile', profileData,  {
    headers :{'Content-Type': 'multipart/form-data'}
})

console.log(res.data)
  return res.data
})

export const deleteUser = createAsyncThunk('delete/user',async({id})=>{
  const res = await axiosInstance.delete(`/users/${id}`)
  return res.data
})
// Slice
const userSlice = createSlice({
  name: 'user',
  initialState: {
    users: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        // console.log(action.payload.data.employees.users)
        state.users = action.payload.data.employees.users;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Create user
      .addCase(createUserEmployee.fulfilled, (state, action) => {
        state.users.push(action.payload.result.user);
      })

      // Update user
      .addCase(updateUser.fulfilled, (state, action) => {
        console.log(action.payload)
        const updatedUser = action.payload.result;
        const index = state.users.findIndex(user => user.id === updatedUser.id);
        if (index !== -1) {
          state.users[index] = updatedUser;
        }
      })

      // delete user
      .addCase(deleteUser.fulfilled, (state, action)=>{
        const deletedUser_id = action.payload._id
        state.users = state.users.filter((user)=> user._id !== deletedUser_id)
      })
  }
});

export default userSlice.reducer;
