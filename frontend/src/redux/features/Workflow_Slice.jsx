import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../axios_utilities/axios_instance';

// CREATE WORKFLOW async thunk
export const createWorkflow = createAsyncThunk(
    'workflow/createWorkflow',
    async (workflowName, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.post('workflows/create_workflow', { workflowName });
            // console.log(response.data)   
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to create workflow');
        }
    }
);
// trigger workflow event
export const triggerWorkflowEvent = createAsyncThunk(
    'workflow/trigger_event',
    async (event, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.post('workflows/trigger_workflow_event', { event });
            // console.log(response.data)
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to trigger event');
        }
    }
);

// trigger workflow event
export const fetchWorkflows = createAsyncThunk(
    'workflow/user_workflows',
    async (_, { rejectWithValue }) => {
        try {
       

            const response = await axiosInstance.get('workflows/user_workflows');

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to fetch workflows');
        }
    }
);

export const fetchWorkflow_Details = createAsyncThunk(
    'workflow/user_workflows_details',
    async (worflowId, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.post('workflows/user_workflows_details');

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to fetch workflows', { worflowId });
        }
    }
);

// /:fieldMappingsConfigId

export const updatedWebhook_fields = createAsyncThunk(
    'workflow/update field mapping',
    async ({ fieldMappingsConfigId, fieldDetails }, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.patch(`workflows/${fieldMappingsConfigId}`, fieldDetails);

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to update mapped fields', { fieldDetails });
        }
    }
);

const workflowSlice = createSlice({
    name: "workflow",
    initialState: {
        workflows: [],
        workflowLoading:false,
        workflowError:null,

        loading: false,
        error: null
    },
    reducers: {},

    extraReducers: (builder) => {
        builder

            .addCase(createWorkflow.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createWorkflow.fulfilled, (state, action) => {
                state.loading = false;
                // console.log(action.payload.result.createdWorkflow)
                state.workflows.push(action.payload.result.createdWorkflow);

            })
            .addCase(createWorkflow.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            })

            // fetch user workflows
            .addCase(fetchWorkflows.pending, (state) => {
                state.workflowLoading = true;
                state.workflowError = null;
            })
            .addCase(fetchWorkflows.fulfilled, (state, action) => {
                state.workflowLoading = false;
                state.workflows = action.payload.result.workflow;

            })
            .addCase(fetchWorkflows.rejected, (state, action) => {
                state.workflowLoading= false;
                state.workflowError = action.payload || action.error.message;
            })

            //handling trigger flow event
            .addCase(triggerWorkflowEvent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(triggerWorkflowEvent.fulfilled, (state, action) => {
                state.loading = false;
                // Handle the trigger response as needed
                // You might want to update a specific workflow's status
                state.error = null;
            })
            .addCase(triggerWorkflowEvent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            })
    }
});




export default workflowSlice.reducer;