import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetchAllLeads = createAsyncThunk("leads/company_leads", async () => {

    const res = await axiosInstance.get('/leads/company_leads')

    return res.data;
})

export const fetchWorkflow_Leads = createAsyncThunk("leads/workflow_leads", async ({ workflowId, companyId }) => {
    console.log("hitting this cotroller")
    const res = await axiosInstance.get(`/leads/workflow_leads?companyId=${companyId}&workflowId=${workflowId}`)

    return res.data;

})


export const updateLeads = createAsyncThunk("leads/update", async ({ id, update }, { rejectWithValue }) => {

    try {
        const res = await axiosInstance.put(`/leads/${id}`, update)

        return res.data
    }
    catch (err) {
        return rejectWithValue(err.response.data)
    }

})
export const createLeads = createAsyncThunk("leads/create_lead", async (leadsDetails) => {

    const res = await axiosInstance.post('/leads/create_lead', leadsDetails)

    return res.data
})

export const createColumns = createAsyncThunk("leads/create_columns", async ({ workflowId, columnDetails }) => {
    console.log(columnDetails)
    const res = await axiosInstance.post('/leads/add_columns', { workflowId, columnDetails })

    return res.data
})

export const deleteLeads = createAsyncThunk("leads/delete", async ({ id }) => {
    const res = await axiosInstance.delete(`leads/${id}`)

    return res.data
})

export const csvUpload = createAsyncThunk("leads/csv_upload", async ({ csvfile, workflowId,  assignedUserIds }) => {

    const formData = new FormData()
    formData.append("file", csvfile)
    formData.append("workflowId", workflowId)
    formData.append("assignedUserIds", JSON.stringify(assignedUserIds) )

    const res = await axiosInstance.post('leads/csv_upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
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
    name: "lead",
    initialState: {
        leads: [],
        leadColumns: [],
        exportLeads: [],
        loading: false,
        error: null,
        csvUploadStatus: null,

        workflowLeads: [],
        workflowLeadsLoading: false,
        workflowLeadsError: null
    },

    reducers: {},
    extraReducers: (builder) => {
        builder
            // for fetching leads
            .addCase(fetchAllLeads.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchAllLeads.fulfilled, (state, action) => {
                state.loading = false
                state.leads = action.payload.data.companyLeads.leads
            })
            .addCase(fetchAllLeads.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })



            // workflow leads
            .addCase(fetchWorkflow_Leads.pending, (state) => {
                state.workflowLeadsLoading = true
            })
            .addCase(fetchWorkflow_Leads.fulfilled, (state, action) => {
                state.workflowLeadsLoading = false

                state.workflowLeads = action.payload.result.companyLeads

            })
            .addCase(fetchWorkflow_Leads.rejected, (state, action) => {
                state.workflowLeadsLoading = false;
                state.workflowLeadsError = action.error.message;
            })


            // for creating columns

            .addCase(createColumns.fulfilled, (state, action) => {
                state.leadColumns = action.payload?.columns?.fields
            })


            //   lead update 
            .addCase(updateLeads.fulfilled, (state, action) => {
                const updateLeads = action.payload.data.lead
                console.log("slice", updateLeads)
                const index = state.leads.findIndex(lead => lead.id === updateLeads.id);


                if (index != -1) {
                    state.leads[index] = updateLeads;
                }


                // Update workflow CATEGORY specific leads
                const catIndex = state.workflowLeads.findIndex(lead => lead.id === updateLeads.id);
                if (catIndex !== -1) {
                    state.workflowLeads[catIndex] = updateLeads;
                }
            })


            //   lead add
            .addCase(createLeads.fulfilled, (state, action) => {
                const newLead = action.payload.data.lead;

                // 1. Always push to ALL leads
                state.leads.push(newLead);

                // 2. If workflow leads list is currently active, push there too
                const existsInWorkflow = state.workflowLeads.some(
                    (lead) => lead.workflowId === newLead.workflowId
                );

                // Only push if current workflow matches
                if (existsInWorkflow) {
                    state.workflowLeads.push(newLead);
                }
            })




            //      lead delete
            .addCase(deleteLeads.fulfilled, (state, action) => {
                const deletedLead = action.payload.lead
                state.leads = state.leads.filter((lead) => lead.id !== deletedLead.id)
                state.workflowLeads = state.workflowLeads.filter((lead) => lead.id !== deletedLead.id)  
            })



            // for csv upload case
            .addCase(csvUpload.pending, (state, action) => {
                state.csvUploadStatus = "pending"
            })
            .addCase(csvUpload.fulfilled, (state, action) => {
                state.csvUploadStatus = "succeeded"
            })

            .addCase(csvUpload.rejected, (state, action) => {
                state.csvUploadStatus = "rejected"
            })
    }
})


export default leadSlice.reducer



