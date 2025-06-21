import { configureStore } from '@reduxjs/toolkit'
import leadReducer from './features/leadSlice'
import userReducer from './features/userSlice'
import authReducer from './features/authSlice'
import taskReducder from './features/taskSlice'
import customerReducer from './features/customerSlice'




const store = configureStore({
  reducer:{
    lead: leadReducer,
    user:userReducer,
    auth: authReducer,
    task: taskReducder,
    customer:customerReducer
  }
})

export default store
