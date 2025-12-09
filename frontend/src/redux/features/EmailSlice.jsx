import axiosInstance from '../../axios_utilities/axios_instance'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'


export const sendSingleEmails = createAsyncThunk("email/individuals", async ({ emailMessage }) => {
    console.log(emailMessage)
    const res = await axiosInstance.post("/email/individualEmail", emailMessage)
    return res.data
})

export const sendBulkEmails = createAsyncThunk("email/bulkemail", async (payload) => {
    console.log(payload)
    const res = await axiosInstance.post("/email/send_bulk_emails", payload)
    return res.data
})

export const createEmailCampaign = createAsyncThunk("email/create_campaign", async (title) => {

    const res = await axiosInstance.post("email/create_campaign", { title })
    console.log(res.data)
    return res.data
});

export const editEmailCampaign = createAsyncThunk("email/edit_campaign", async ({ templateId, campaignId }) => {

    const res = await axiosInstance.put("email/edit_campaign", { templateId, campaignId })
    console.log(res.data)
    return res.data
});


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

export const fetchEmailTemplates = createAsyncThunk(
    'email/user_templates',
    async (_, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.get('email/user_templates');

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to user tempaltes');
        }
    }
);

export const createEmailTemplate = createAsyncThunk("email/create_email_template", async ({ html, design, templateName }) => {

    const res = await axiosInstance.post("email/create_email_template", { html, design, templateName })
    console.log(res.data)
    return res.data
})

export const updateEmailTemplate = createAsyncThunk("email/update_email_template", async ({ html, design, templateId }) => {

    const res = await axiosInstance.post("email/update_email_template", { html, design, templateId })
    console.log(res.data)
    return res.data
})


const emailSlice = createSlice({
    name: "email",
    initialState: {
        loading: false,
        error: null,
        campaign: [],
        emailTemplates: [],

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

            //    fetch email templates
            .addCase(fetchEmailTemplates.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchEmailTemplates.fulfilled, (state, action) => {
                state.loading = false
                state.emailTemplates = action.payload.result
            })
            .addCase(fetchEmailTemplates.rejected, (state, action) => {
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
                console.log(action.payload)
            })
            .addCase(sendBulkEmails.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })


            //    for email template creation
            .addCase(createEmailTemplate.pending, (state) => {
                state.loading = true
            })
            .addCase(createEmailTemplate.fulfilled, (state, action) => {
                state.loading = false
                console.log(action.payload)
                state.emailTemplates.companyTemplates.push(action.payload.result)
            })
            .addCase(createEmailTemplate.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            //    for email template edit
            .addCase(updateEmailTemplate.pending, (state) => {
                state.loading = true
            })
            .addCase(updateEmailTemplate.fulfilled, (state, action) => {
                state.loading = false
                const updateTemplate = action.payload.result

                const index = state.emailTemplates.companyTemplates.findIndex(template => template.id === updateTemplate.id);


                if (index != -1) {
                    state.emailTemplates.companyTemplates[index] = updateTemplate;
                }
            })
            .addCase(updateEmailTemplate.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

    }
})

export default emailSlice.reducer