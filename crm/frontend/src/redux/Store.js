import { configureStore } from '@reduxjs/toolkit';

import leadReducer from './features/leadSlice';
import userReducer from './features/userSlice';
import authReducer from './features/authSlice';
import taskReducder from './features/taskSlice';
import customerReducer from './features/customerSlice';
import submissionReducer from './features/submissionSlice'
import companyReducer    from './features/companySlice'

const store = configureStore({
  reducer: {
    lead: leadReducer,
    user: userReducer,
    auth: authReducer,
    task: taskReducder,
    customer: customerReducer,
    submission: submissionReducer,
    company:companyReducer
  }
});

export default store;
