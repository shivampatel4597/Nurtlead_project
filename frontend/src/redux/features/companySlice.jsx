import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetchCompanies = createAsyncThunk("companies/all_companies", async () => {
    // console.log("it is working fine")
    const res = await axiosInstance.get('/company/getAll_companies')

    return res.data;
})



export const registerCompanies = createAsyncThunk("companies/register_company", async(newCompany)=>{
 

 
    const res = await axiosInstance.post('/company/register_company', newCompany, {
    headers :{'Content-Type': 'multipart/form-data'}
} )  
    return res.data   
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

// export const deleteLeads = createAsyncThunk("leads/delete", async({id})=>{
//     const res = await axiosInstance.delete(`leads/${id}`)
//       console.log(res.data)
//     return res.data
// })


const companySlice = createSlice({
    name:"company",
    initialState : {
        companies: [],
        loading:false,
        error:null,
      
    },

    reducers:{},
    extraReducers: (builder) =>{
        builder 
        // for fetching leads
        .addCase(registerCompanies.pending, (state)=>{
            state.loading = true
        })
        .addCase(registerCompanies.fulfilled, (state, action)=> {
            state.loading = false
      state.companies = [...state.companies, action.payload];

        })
        .addCase(registerCompanies.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
          })


          // Fetch all companies
.addCase(fetchCompanies.pending, (state) => {
  state.loading = true;
  state.error = null;
})
.addCase(fetchCompanies.fulfilled, (state, action) => {
  state.loading = false;
  state.companies = action.payload.result;
})
.addCase(fetchCompanies.rejected, (state, action) => {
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



       
    }
})


export default companySlice.reducer



