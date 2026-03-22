import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App.jsx'
  import { ToastContainer } from 'react-toastify';
// import  store from './redux/Store.js'
import {store,persistor} from '../src/redux/Store.js'
import {Provider} from 'react-redux'
import { PersistGate } from "redux-persist/integration/react";





createRoot(document.getElementById('root')).render(
  <Provider store={store}>

     <PersistGate loading={null} persistor={persistor}>
      <App />
    </PersistGate>
    <ToastContainer/>
    
  </Provider>,
)
