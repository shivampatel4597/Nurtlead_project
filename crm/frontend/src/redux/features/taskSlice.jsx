import { createSlice, createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

export const createTask = createAsyncThunk("/create_task", async(payload,  { rejectWithValue })=>{
    console.log("in slice", payload)
    try{
        const res = await axiosInstance.post("/task/create_task", payload)
        return res.data 
    }
    catch(err){
        return rejectWithValue(err.response.data)
    }
   
})

export const getTask = createAsyncThunk("/getTask", async(_,{rejectWithValue})=>{
    try{

        const res = await axiosInstance.get("/task/get_task")
        // console.log(res.data)
        return res.data
    }
    catch(err){
        return rejectWithValue(err.response.data)
    }

})

export const fetchAllotedTask = createAsyncThunk("/alloted_task", async(_, {rejectWithValue})=>{
    try{
        const res = await axiosInstance.get("/task/alloted_task")
        // console.log(res.data)
        return res.data
    }catch(err){
        return rejectWithValue(err.response.data)
    }
})


const taskSlice = createSlice({
    name: "task",
    initialState:{
        task:[], 
        allotedTask:[] ,
       loading:false , error:null
    },

    reducers:{},
    extraReducers: (builder)=>{
        builder
        // for create task handling
        .addCase(createTask.pending, (state,action)=>{
            state.loading = true
        })
        .addCase(createTask.fulfilled, (state, action)=>{
            state.task.push(action.payload)
            state.loading = false
        })
        .addCase(createTask.rejected, (state, action)=>{
            state.loading = false;
           state.error = action.error.message;
        })


        // for gettask handling
        .addCase(getTask.pending, (state,action)=>{
            state.loading = true
        })

     .addCase(getTask.fulfilled,(state,action)=>{
        state.task = action.payload
        state.loading= false
     })

         .addCase(getTask.rejected, (state,action)=>{
            state.loading = false
        })

          // for fetchAllotedTask handling
        .addCase(fetchAllotedTask.pending, (state,action)=>{
            state.loading = true
        })

     .addCase(fetchAllotedTask.fulfilled,(state,action)=>{
        state.allotedTask = action.payload
        state.loading= false
     })

         .addCase(fetchAllotedTask.rejected, (state,action)=>{
            state.loading = false
        })
    }

})

export default taskSlice.reducer