import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetchSubmission = createAsyncThunk("submission/all_submission", async () => {

    const res = await axiosInstance.get('/wordpress_submission')   
    console.log(res.data)
    return res.data;
})

export const updateSubmissions = createAsyncThunk("submission/update", async({id, update}, {rejectWithValue})=>{
console.log("reached here in us")
    try{
        console.log(update)
 const  res = await axiosInstance.put(`/wordpress_submission/${id}`, update)
  
    return res.data
    }
    catch(err){
        return rejectWithValue(err.response.data)
    }
   
})


export const deleteSubmissions = createAsyncThunk("submission/delete", async({id})=>{
    const res = await axiosInstance.delete(`/wordpress_submission/${id}`)
      console.log(res.data)
    return res.data
})



const submissionSlice = createSlice({
    name:"submission",
    initialState : {
        submissions: [],
        loading:false,
        error:null,
   
    },
  
    reducers:{},
    extraReducers: (builder) =>{
        builder 
        // for fetching leads
        .addCase(fetchSubmission.pending, (state)=>{
            state.loading = true
        })
        .addCase(fetchSubmission.fulfilled, (state, action)=> {
            state.loading = false
            state.submissions = action.payload
        })
        .addCase(fetchSubmission.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
          })

        //   submission update 
        .addCase(updateSubmissions.fulfilled, (state, action)=>{
            const updateSubmission = action.payload
          
            const index = state.submissions.findIndex(submission => submission._id === updateSubmission._id);


          if(index!=-1){
            state.submissions[index] = updateSubmission;
          }
        })

        //  submission delete
       .addCase(deleteSubmissions.fulfilled, (state, action)=>{
        const deletedSubmission_id = action.payload._id
        state.submissions = state.submissions.filter((submission) => submission._id !== deletedSubmission_id)
       })



    }
})


export default submissionSlice.reducer



