import { configureStore } from '@reduxjs/toolkit'
import leadReducer from './features/leadSlice'
import userReducer from './features/userSlice'
import authReducer from './features/authSlice'






const store = configureStore({
  reducer:{
    lead: leadReducer,
    user:userReducer,
    auth: authReducer
  }
})

export default store
