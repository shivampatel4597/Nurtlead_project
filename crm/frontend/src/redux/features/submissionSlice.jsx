import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetchSubmission = createAsyncThunk("submission/all_submission", async () => {
    // console.log("it is working fine")
    const res = await axiosInstance.get('/wordpress_submission')   
    console.log(res.data)
    return res.data;
})

// export const updateLeads = createAsyncThunk("leads/update", async({id, update}, {rejectWithValue})=>{

//     try{
//  const  res = await axiosInstance.put(`/leads/${id}`, update)
  
//     return res.data
//     }
//     catch(err){
//         return rejectWithValue(err.response.data)
//     }
   
// })
// export const createLeads = createAsyncThunk("leads/createlead", async(finalLeads)=>{
 
//     const res = await axiosInstance.post('/leads/create_lead', finalLeads)

//     return res.data
// })

// export const deleteLeads = createAsyncThunk("leads/delete", async({id})=>{
//     const res = await axiosInstance.delete(`leads/${id}`)
//       console.log(res.data)
//     return res.data
// })

// export const csvUpload = createAsyncThunk("leads/csv_upload", async(csvfile)=>{
// const formData = new FormData()
// formData.append("file", csvfile)

// const res = await axiosInstance.post('leads/csv_upload', formData,{
//     headers :{'Content-Type': 'multipart/form-data'}
// })
// return res.data
// })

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

        //   lead update 
        // .addCase(updateLeads.fulfilled, (state, action)=>{
        //     const updateLeads = action.payload
        //     console.log("slice", updateLeads)
        //     const index = state.leads.findIndex(lead => lead._id === updateLeads._id);


        //   if(index!=-1){
        //     state.leads[index] = updateLeads;
        //   }
        // })

    //      lead delete
    //    .addCase(deleteLeads.fulfilled, (state, action)=>{
    //     const deletedLead_id = action.payload._id
    //     state.leads = state.leads.filter((lead) => lead._id !== deletedLead_id)
    //    })



        // for csv upload case
        // .addCase(csvUpload.pending,(state, action)=>{
        //     state.csvUploadStatus = "pending"
        // })
        //  .addCase(csvUpload.fulfilled,(state, action)=>{
        //     state.csvUploadStatus = "succeeded"
        // })

        //  .addCase(csvUpload.rejected,(state, action)=>{
        //     state.csvUploadStatus = "rejected"
        // })
    }
})


export default submissionSlice.reducer



