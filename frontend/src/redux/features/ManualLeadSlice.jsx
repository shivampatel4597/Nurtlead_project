import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetch_AllManualLeads = createAsyncThunk("manual_leads/company_leads", async () => {

    const res = await axiosInstance.get('/manual_leads/company_leads')
    console.log(res.data)

    return res.data;
})

export const fetch_SpecificManualLeads = createAsyncThunk("manual_leads/manualcategory_leads", async ({ manualLeadCategoryId, companyId }) => {
    console.log("hitting this cotroller")
    const res = await axiosInstance.get(`/manual_leads/manualcategory_leads?companyId=${companyId}&manualLeadCategoryId=${manualLeadCategoryId}`)

    return res.data;

})


export const createManualLeads = createAsyncThunk("manual_leads/create_manual_lead", async (leadsDetails) => {

    const res = await axiosInstance.post('/manual_leads/create_manual_lead', leadsDetails)


    return res.data
})


export const updateLeads = createAsyncThunk("manual_leads/update", async ({ id, update }, { rejectWithValue }) => {

    try {

        const res = await axiosInstance.put(`/manual_leads/${id}`, update)
      

        return res.data
    }
    catch (err) {
        return rejectWithValue(err.response.data)
    }

})


export const createColumns = createAsyncThunk("manual_leads/create_columns", async ({ workflowId, columnDetails }) => {

    const res = await axiosInstance.post('/manual_leads/add_columns', { workflowId, columnDetails })

    return res.data
})

export const deleteLeads = createAsyncThunk("manual_leads/delete", async ({ id }) => {
    const res = await axiosInstance.delete(`manual_leads/${id}`)

    return res.data
})

export const Manual_csvUpload = createAsyncThunk("manual_leads/csv_upload", async ({ csvfile, manualLeadCategoryId,  assignedUserIds }) => {

    const formData = new FormData()
    formData.append("file", csvfile)
    formData.append("manualLeadCategoryId", manualLeadCategoryId)
    formData.append("assignedUserIds", JSON.stringify(assignedUserIds))

    const res = await axiosInstance.post('manual_leads/csv_upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })

    return res.data
})

export const Manual_leadExport = createAsyncThunk(
    "manual_leads/csv_export",
    async (filters, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post("manual_leads/csv_export", filters, {
                responseType: "blob", // important for CSV
            });

            // Create blob URL
            const blob = new Blob([res.data], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);

            // Download file
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "manual_leads.csv");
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


const ManualLeadSlice = createSlice({
    name: "manuallead",
    initialState: {
        manualleads: [],
        manual_leadColumns: [],
        exportManualLeads: [],
        loading: false,
        error: null,
        csvUploadStatus: null,

        manualCategoryLeads: [],
        manualCategoryLeadsLoading: false,
        ManualLeadSliceError: null
    },

    reducers: {},
    extraReducers: (builder) => {
        builder
            // for fetching leads
            .addCase(fetch_AllManualLeads.pending, (state) => {
                state.loading = true
            })
            .addCase(fetch_AllManualLeads.fulfilled, (state, action) => {
                state.loading = false
                state.manualleads = action.payload.data.companyLeads.manualLeads
            })
            .addCase(fetch_AllManualLeads.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })



            // workflow leads
            .addCase(fetch_SpecificManualLeads.pending, (state) => {
                state.manualCategoryLeadsLoading = true
            })
            .addCase(fetch_SpecificManualLeads.fulfilled, (state, action) => {
                state.manualCategoryLeadsLoading = false

                state.manualCategoryLeads = action.payload.result.companyManualLeads

            })
            .addCase(fetch_SpecificManualLeads.rejected, (state, action) => {
                state.manualCategoryLeadsLoading = false;
                state.ManualLeadSliceError = action.error.message;
            })


            // for creating columns

            .addCase(createColumns.fulfilled, (state, action) => {
                state.leadColumns = action.payload?.columns?.fields
            })


            //   lead update 
            .addCase(updateLeads.fulfilled, (state, action) => {
                const updated = action.payload.data.lead;

                // Update ALL manual leads
                const allIndex = state.manualleads.findIndex(lead => lead.id === updated.id);
                if (allIndex !== -1) {
                    state.manualleads[allIndex] = updated;
                }

                // Update CATEGORY specific leads
                const catIndex = state.manualCategoryLeads.findIndex(lead => lead.id === updated.id);
                if (catIndex !== -1) {
                    state.manualCategoryLeads[catIndex] = updated;
                }
            })


            //      lead delete
            .addCase(deleteLeads.fulfilled, (state, action) => {
                const deletedLead = action.payload.lead

                state.manualleads = state.manualleads.filter((lead) => lead.id !== deletedLead.id)
            })



            // for csv upload case
            .addCase(Manual_csvUpload.pending, (state, action) => {
                state.csvUploadStatus = "pending"
            })
            .addCase(Manual_csvUpload.fulfilled, (state, action) => {
                state.csvUploadStatus = "succeeded"
            })

            .addCase(Manual_csvUpload.rejected, (state, action) => {
                state.csvUploadStatus = "rejected"
            })
    }
})


export default ManualLeadSlice.reducer



