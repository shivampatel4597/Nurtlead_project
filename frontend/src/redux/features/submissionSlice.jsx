import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";


export const fetchSubmission = createAsyncThunk("submission/all_submission", async () => {

    const res = await axiosInstance.get('/submission/company_submission')


    return res.data;
})

export const fetchWorkflow_Submission = createAsyncThunk("submission/workflow_submissions", async ({ workflowId, companyId }) => {
    console.log("hitting this cotroller")
    const res = await axiosInstance.get(`/submission/workflow_submissions?companyId=${companyId}&workflowId=${workflowId}`)

    return res.data;

})


export const updateSubmissions = createAsyncThunk("submission/update", async ({ id, update }, { rejectWithValue }) => {

    try {

        const res = await axiosInstance.put(`/submission/${id}`, update)

        return res.data
    }
    catch (err) {
        return rejectWithValue(err.response.data)
    }

})


export const deleteSubmissions = createAsyncThunk("submission/delete", async ({ id }) => {
    const res = await axiosInstance.delete(`/submission/${id}`)
    console.log(res.data)
    return res.data
})

export const submissionExport = createAsyncThunk(
    "submission/csv_export",
    async (filters, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post("submission/csv_export", filters, {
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



const submissionSlice = createSlice({
    name: "submission",
    initialState: {
        submissions: [],
        loading: false,
        error: null,


        workflowSubmission: [],
        workflowSubmissionLoading: false,
        workflowSubmissionError: null
    },

    reducers: {},
    extraReducers: (builder) => {
        builder
            // for fetching all leads
            .addCase(fetchSubmission.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchSubmission.fulfilled, (state, action) => {
                state.loading = false
                state.submissions = action.payload.data.companySubmission.submission
            })
            .addCase(fetchSubmission.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })


            // workflow leads
            .addCase(fetchWorkflow_Submission.pending, (state) => {
                state.workflowSubmissionLoading = true
            })
            .addCase(fetchWorkflow_Submission.fulfilled, (state, action) => {
                state.workflowSubmissionLoading = false

                state.workflowSubmission = action.payload.result.companySubmission

            })
            .addCase(fetchWorkflow_Submission.rejected, (state, action) => {
                state.workflowSubmissionLoading = false;
                state.workflowSubmissionError = action.error.message;
            })

            // update submission
            .addCase(updateSubmissions.fulfilled, (state, action) => {
                const updatedSubmission = action.payload.submission;

                if (!updatedSubmission) return;

                const index = state.submissions
                    ?.findIndex((item) => String(item.id) === String(updatedSubmission.id));

                if (index !== -1) {
                    state.submissions[index] = updatedSubmission;
                }
            })


            //  submission delete
            .addCase(deleteSubmissions.fulfilled, (state, action) => {
                const deletedSubmission = action.payload.submission
                state.submissions = state.submissions.filter((submission) => submission.id !== deletedSubmission.id)
            })



    }
})


export default submissionSlice.reducer



