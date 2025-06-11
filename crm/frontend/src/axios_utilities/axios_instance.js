import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5000/api'

})

// request interceptor
axiosInstance.interceptors.request.use((config)=>{

    const token = localStorage.getItem("access_token")
    config.headers.Authorization = `Bearer ${token}`
    return config
},
(error)=> Promise.reject(error))

// response interceptor
axiosInstance.interceptors.response.use((response)=>{
    return response
}, (error)=> Promise.reject(error))


export default axiosInstance