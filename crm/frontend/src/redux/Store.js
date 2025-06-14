import { configureStore } from '@reduxjs/toolkit'
import leadReducer from './features/leadSlice'
import userReducer from './features/userSlice'
import authReducer from './features/authSlice'
import taskReducder from './features/taskSlice'





const store = configureStore({
  reducer:{
    lead: leadReducer,
    user:userReducer,
    auth: authReducer,
    task: taskReducder
  }
})

export default store
