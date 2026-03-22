

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetchAllCustomer = createAsyncThunk("customers/company_customers", async () => {
    // console.log("it is working fine")
    const res = await axiosInstance.get('/customers/company_customers')
    // console.log(res.data)
    return res.data;
})

export const fetchWorkflow_Customer = createAsyncThunk("customers/workflow_customers", async ({ workflowId, companyId }) => {

    const res = await axiosInstance.get(`/customers/workflow_customers?companyId=${companyId}&workflowId=${workflowId}`)

    return res.data;

})



export const updateCustomers = createAsyncThunk("customers/update", async ({ id, update }, { rejectWithValue }) => {

    try {
        const res = await axiosInstance.put(`/customers/${id}`, update)

        return res.data
    }
    catch (err) {
        return rejectWithValue(err.response.data)
    }

})

export const customerExport = createAsyncThunk(
    "customers/csv_export",
    async (filters, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post("customers/csv_export", filters, {
                responseType: "blob", // important for CSV
            });

            // Create blob URL
            const blob = new Blob([res.data], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);

            // Download file
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "customers.csv");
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


const customerSlice = createSlice({
    name: "customer",
    initialState: {
        customers: [],
        loading: false,
        error: null,
        workflowCustomers: [],
        workflowCustomerLoading: false,
        workflowCustomerError: null

    },

    reducers: {},
    extraReducers: (builder) => {
        builder
            // for fetching customer
            .addCase(fetchAllCustomer.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchAllCustomer.fulfilled, (state, action) => {
                state.loading = false

                state.customers = action.payload.result.companyCustomers.customers
            })
            .addCase(fetchAllCustomer.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // workflow customer
            .addCase(fetchWorkflow_Customer.pending, (state) => {
                state.workflowCustomerLoading = true
            })
            .addCase(fetchWorkflow_Customer.fulfilled, (state, action) => {
                state.workflowCustomerLoading = false
                console.log(action.payload.result.companyCustomers)
                state.workflowCustomers = action.payload.result.companyCustomers

            })
            .addCase(fetchWorkflow_Customer.rejected, (state, action) => {
                state.workflowCustomerLoading = false;
                state.workflowCustomerError = action.error.message;
            })

        //   customer update 
        .addCase(updateCustomers.fulfilled, (state, action)=>{
            const updatedCustomer = action.payload.customer
          
            const index = state.customers.findIndex(customer => customer.id === updatedCustomer.id);


          if(index!=-1){
            state.customers[index] = updatedCustomer;
          }


            const catIndex = state.workflowCustomers.findIndex(customer => customer.id === updatedCustomer.id);
                if (catIndex !== -1) {
                    state.workflowCustomers[catIndex] = updatedCustomer;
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


export default customerSlice.reducer



