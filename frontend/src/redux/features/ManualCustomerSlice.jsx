

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetch_AllManualCustomers = createAsyncThunk("manual_customers/company_customers", async () => {
    // console.log("it is working")
    const res = await axiosInstance.get('/manual_customers/company_customers')
    // console.log(res.data)
    return res.data;
})

export const fetch_SpecificManualCustomers = createAsyncThunk("manual_customers/manualcategory_customers", async ({ manualLeadCategoryId, companyId }) => {

    const res = await axiosInstance.get(`/manual_customers/manualcategory_customers?companyId=${companyId}&manualLeadCategoryId=${manualLeadCategoryId}`)
// console.log("specific manual customers response", res.data)
    return res.data;

})



export const updateManualCustomers = createAsyncThunk("manual_customers/update", async ({ id, update }, { rejectWithValue }) => {

    try {
        const res = await axiosInstance.put(`/manual_customers/${id}`, update)

        return res.data
    }
    catch (err) {
        return rejectWithValue(err.response.data)
    }

})

export const ManualCustomer_Export = createAsyncThunk(
    "manual_customers/csv_export",
    async (filters, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post("manual_customers/csv_export", filters, {
                responseType: "blob", // important for CSV
            });

            // Create blob URL
            const blob = new Blob([res.data], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);

            // Download file
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "manualcustomers.csv");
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


const ManualCustomerSlice = createSlice({
    name: "manualcustomer",
    initialState: {
        manualcustomers: [],
        loading: false,
        error: null,
        manualCategoryCustomers: [],
        manualCategoryCustomerLoading: false,
        manualCategoryCustomerError: null

    },

    reducers: {},
    extraReducers: (builder) => {
        builder
            // for fetching all manual customer
            .addCase(fetch_AllManualCustomers.pending, (state) => {
                state.loading = true
            })
            .addCase(fetch_AllManualCustomers.fulfilled, (state, action) => {
                state.loading = false

                state.manualcustomers = action.payload.result.manualCustomers
            })
            .addCase(fetch_AllManualCustomers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // manual category wise  customer
            .addCase(fetch_SpecificManualCustomers.pending, (state) => {
                state.manualCategoryCustomerLoading = true
            })
            .addCase(fetch_SpecificManualCustomers.fulfilled, (state, action) => {
                state.manualCategoryCustomerLoading = false
              
                state.manualCategoryCustomers = action.payload.result.Manual_Customers

            })
            .addCase(fetch_SpecificManualCustomers.rejected, (state, action) => {
                state.manualCategoryCustomerLoading = false;
                state.manualCategoryCustomerError = action.error.message;
            })

     //   customer update 
             .addCase(updateManualCustomers.fulfilled, (state, action)=>{
                // console.log("updated manual customer action payload", action.payload)
                 const updatedCustomer = action.payload.manual_customer
               
                 const index = state.manualcustomers.findIndex(customer => customer.id === updatedCustomer.id);
     
     
               if(index!=-1){
                 state.manualcustomers[index] = updatedCustomer;
               }
     
     
                 const catIndex = state.manualCategoryCustomers.findIndex(customer => customer.id === updatedCustomer.id);
                     if (catIndex !== -1) {
                         state.manualCategoryCustomers[catIndex] = updatedCustomer;
                     }
             })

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


export default ManualCustomerSlice.reducer



