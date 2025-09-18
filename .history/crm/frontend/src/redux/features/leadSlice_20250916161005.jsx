import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetchLeads = createAsyncThunk("leads/all_leads", async () => {
    // console.log("it is working fine")
    const res = await axiosInstance.get('/leads')
        
    return res.data;
})

export const updateLeads = createAsyncThunk("leads/update", async({id, update}, {rejectWithValue})=>{

    try{
 const  res = await axiosInstance.put(`/leads/${id}`, update)
  
    return res.data
    }
    catch(err){
        return rejectWithValue(err.response.data)
    }
   
})
export const createLeads = createAsyncThunk("leads/createlead", async(finalLeads)=>{
 
    const res = await axiosInstance.post('/leads/create_lead', finalLeads)

    return res.data
})

export const deleteLeads = createAsyncThunk("leads/delete", async({id})=>{
    const res = await axiosInstance.delete(`leads/${id}`)
    
    return res.data
})

export const csvUpload = createAsyncThunk("leads/csv_upload", async(csvfile)=>{
const formData = new FormData()
formData.append("file", csvfile)

const res = await axiosInstance.post('leads/csv_upload', formData,{
    headers :{'Content-Type': 'multipart/form-data'}
})
return res.data
})

export const leadExport = createAsyncThunk(
  "leads/csv_export",
  async (filters, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("leads/csv_export", filters, {
        responseType: "blob", // important for CSV
      });

      // Create blob URL
      const blob = new Blob([res.data], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);

      // Download file
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "leads.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      return true; // only return success flag
    } catch (err) {
      return rejectWithValue(err.response?.data || "CSV export failed");
    }
  }
);


const leadSlice = createSlice({
    name:"lead",
    initialState : {
        leads: [],
        exportLeads:[],
        loading:false,
        error:null,
        csvUploadStatus :null
    },

    reducers:{},
    extraReducers: (builder) =>{
        builder 
        // for fetching leads
        .addCase(fetchLeads.pending, (state)=>{
            state.loading = true
        })
        .addCase(fetchLeads.fulfilled, (state, action)=> {
            state.loading = false
            state.leads = action.payload
        })
        .addCase(fetchLeads.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
          })

        //   lead update 
        .addCase(updateLeads.fulfilled, (state, action)=>{
            const updateLeads = action.payload
            console.log("slice", updateLeads)
            const index = state.leads.findIndex(lead => lead._id === updateLeads._id);


          if(index!=-1){
            state.leads[index] = updateLeads;
          }
        })

    //      lead delete
       .addCase(deleteLeads.fulfilled, (state, action)=>{
        const deletedLead_id = action.payload._id
        state.leads = state.leads.filter((lead) => lead._id !== deletedLead_id)
       })



        // for csv upload case
        .addCase(csvUpload.pending,(state, action)=>{
            state.csvUploadStatus = "pending"
        })
         .addCase(csvUpload.fulfilled,(state, action)=>{
            state.csvUploadStatus = "succeeded"
        })

         .addCase(csvUpload.rejected,(state, action)=>{
            state.csvUploadStatus = "rejected"
        })
    }
})


export default leadSlice.reducer



