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

export const updateTask = createAsyncThunk("/update_task", async({id, update}, {rejectWithValue})=>{
    try{
        console.log(id, update)
  const res = await axiosInstance.put(`/task/${id}`, update)
  return res.data
    }catch(err){
  return rejectWithValue(err.response.data)
    }
})

export const deleteTask = createAsyncThunk("/delete_task", async({id}, {rejectWithValue})=>{
    try{
        console.log(id)
const res = await axiosInstance.delete(`task/${id}`)
return res.data
    }catch(err){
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
            state.task.push(action.payload.task)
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


         //      task delete
               .addCase(deleteTask.fulfilled, (state, action)=>{
                console.log(action.payload)
                const deleteTask= action.payload.deletedTask 
                console.log(deleteTask)
                state.task = state.task.filter((task) => task._id !== deleteTask._id)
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

   //   update task 
        .addCase(updateTask.fulfilled, (state, action)=>{
            console.log(action.payload)
            const updateTask = action.payload.task
        
            const index = state.allotedTask.findIndex(task => task._id === updateTask._id);


          if(index!=-1){
            state.allotedTask[index] = updateTask;
           
          }
        })

    }

})

export default taskSlice.reducer