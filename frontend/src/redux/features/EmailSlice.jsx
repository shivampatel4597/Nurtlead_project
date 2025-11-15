import axiosInstance from '../../axios_utilities/axios_instance'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'


export const sendSingleEmails = createAsyncThunk("email/individuals", async ({ emailMessage }) => {
    console.log(emailMessage)
    const res = await axiosInstance.post("/email/individualEmail", emailMessage)
    return res.data
})

export const sendBulkEmails = createAsyncThunk("email/bulkemail", async ({ emailMessage }) => {
    console.log(emailMessage)
    const res = await axiosInstance.post("/email/bulkEmails", emailMessage)
    return res.data
})

export const createEmailCampaign = createAsyncThunk("email/create_campaign", async (title) => {

    const res = await axiosInstance.post("email/create_campaign", { title })
  console.log(res.data)
    return res.data
})


export const fetchCampaigns = createAsyncThunk(
    'email/user_campaigns',
    async (_, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.get('email/user_campaigns');

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to fetch campaigns');
        }
    }
);


const emailSlice = createSlice({
    name: "email",
    initialState: {
        loading: false,
        error: null,
        campaign: []
    },

    reducers: {},
    extraReducers: (builder) => {
        builder


            //    for campagin creation
            .addCase(createEmailCampaign.pending, (state) => {
                state.loading = true
            })
            .addCase(createEmailCampaign.fulfilled, (state, action) => {
                state.loading = false
                 state.campaign.push(action.payload.result)
            })
            .addCase(createEmailCampaign.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            //    fetch email campaigns
            .addCase(fetchCampaigns.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchCampaigns.fulfilled, (state, action) => {
                state.loading = false
                state.campaign = action.payload.result  
            })
            .addCase(fetchCampaigns.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            //    for individual email compose
            .addCase(sendSingleEmails.pending, (state) => {
                state.loading = true
            })
            .addCase(sendSingleEmails.fulfilled, (state, action) => {
                state.loading = false
            })
            .addCase(sendSingleEmails.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            //    for bulk email compose
            .addCase(sendBulkEmails.pending, (state) => {
                state.loading = true
            })
            .addCase(sendBulkEmails.fulfilled, (state, action) => {
                state.loading = false
            })
            .addCase(sendBulkEmails.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })



    }
})

export default emailSlice.reducer