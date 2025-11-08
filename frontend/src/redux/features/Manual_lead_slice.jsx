import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../axios_utilities/axios_instance';

// create manual lead category
export const createManual_LeadCategory = createAsyncThunk(
    'manual_leads/create_manual_lead_category',
    async (categoryName, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.post('manual_leads/create_manual_lead_category', { manualCategoryName: categoryName });
            console.log(response.data)
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to create manual lead category');
        }
    }
);


// fetch manual lead category 
export const fetchManual_LeadCategory = createAsyncThunk(
    'manual_leads/user_manual_lead_categories',
    async (_, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.get('manual_leads/user_manual_lead_categories');

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to fetch manual lead categories');
        }
    }
);


// create manual lead columns
export const createManualLeadColumns = createAsyncThunk("manual_leads/create_columns", async ({ manualLeadCategoryId, columnDetails }) => {
    console.log(columnDetails)
    const res = await axiosInstance.post('manual_leads/add_columns', { manualLeadCategoryId, columnDetails })

    return res.data
})


// /:fieldMappingsConfigId

// export const updatedWebhook_fields = createAsyncThunk(
//     'workflow/update field mapping',
//     async ({ fieldMappingsConfigId, fieldDetails }, { rejectWithValue }) => {
//         try {


//             const response = await axiosInstance.patch(`workflows/${fieldMappingsConfigId}`, fieldDetails);

//             return response.data;
//         } catch (error) {
//             return rejectWithValue(error.response?.data || 'Failed to update mapped fields', { fieldDetails });
//         }
//     }
// );

const manualLeadSlice = createSlice({
    name: "manualLeadCategory",
    initialState: {
        manuaLeadCategories: [],
        manuaLeadCategoryLoading: false,
        manuaLeadCategoryError: null,
        manualLeadColumns: [],
    },
    reducers: {},

    extraReducers: (builder) => {
        builder

            .addCase(createManual_LeadCategory.pending, (state) => {
                state.manuaLeadCategoryLoading = true;
                state.manuaLeadCategoryError = null;
            })
            .addCase(createManual_LeadCategory.fulfilled, (state, action) => {
                state.manuaLeadCategoryLoading = false;
                state.manuaLeadCategories.push(action.payload.result.name);

            })
            .addCase(createManual_LeadCategory.rejected, (state, action) => {
                state.manuaLeadCategoryLoading = false;
                state.manuaLeadCategoryError = action.payload || action.error.message;
            })


            // create columns
            .addCase(createManualLeadColumns.fulfilled, (state, action) => {
                state.manualLeadColumns = action.payload?.columns?.fields
            })

            // fetch user workflows
            .addCase(fetchManual_LeadCategory.pending, (state) => {
                state.manuaLeadCategoryLoading = true;
                state.manuaLeadCategoryError = null;
            })
            .addCase(fetchManual_LeadCategory.fulfilled, (state, action) => {
                state.manuaLeadCategoryLoading = false;
                state.manuaLeadCategories = action.payload.result.manual_leads_category;

            })
            .addCase(fetchManual_LeadCategory.rejected, (state, action) => {
                state.manuaLeadCategoryLoading = false;
                state.manuaLeadCategoryError = action.payload || action.error.message;
            })


    }
});




export default manualLeadSlice.reducer;