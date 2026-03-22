import axiosInstance from '../../axios_utilities/axios_instance'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'


export const sendSingleEmails = createAsyncThunk("email/individuals", async ({ emailMessage }) => {
    console.log(emailMessage)
    const res = await axiosInstance.post("/email/individualEmail", emailMessage)
    return res.data
})

//----------------------------------- for email verfication
export const EmailVerify_Req = createAsyncThunk("email/send_verify_email", async ({ email }) => {

    const res = await axiosInstance.post("/email/send_verify_email", { email })
    return res.data
})

export const EmailVerify_Status = createAsyncThunk("email/check_verify_email_status", async ({ email }) => {

    const res = await axiosInstance.post("/email/check_verify_email_status", { email })
    return res.data
})


//----------------------------- for domain verfication
export const DomainVerify_Req = createAsyncThunk("email/domain_verify_domain", async ({ domain }) => {

    const res = await axiosInstance.post("/email/send_verify_domain", { domain })

    return res.data
})

export const DomainVerify_Status = createAsyncThunk("email/check_verify_domain_status", async ({ domain }) => {
  
    const res = await axiosInstance.post("/email/check_verify_domain_status", { domain })
    return res.data
})

export const sendBulkEmails = createAsyncThunk("email/bulkemail", async (payload) => {

    const res = await axiosInstance.post("/email/send_bulk_emails", payload)
    return res.data
})

export const createEmailCampaign = createAsyncThunk("email/create_campaign", async (title) => {

    const res = await axiosInstance.post("/email/create_campaign", { title })

    return res.data
});

export const editEmailCampaign = createAsyncThunk("email/edit_campaign", async ({ templateId, campaignId }) => {

    const res = await axiosInstance.put("/email/edit_campaign", { templateId, campaignId })

    return res.data
});

export const deleteEmailCampaign = createAsyncThunk("email/delete", async ({ id }) => {

    const res = await axiosInstance.delete(`/email/${id}`)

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

export const fetchVerifiedMails = createAsyncThunk(
    'email/verified_mails',
    async (_, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.get('email/verified_mails');

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to fetch verified emails');
        }
    }
);

export const fetchVerifiedDomains = createAsyncThunk(
    'email/verified_domains',
    async (_, { rejectWithValue }) => {
        try {


            const response = await axiosInstance.get('email/verified_domains');

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to fetch verified domains');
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
        verifiedEmails: [],
        verifiedDomains: [],
        campaign: [],
        dnsRecords: [],
        emailTemplates: [],

    },

    reducers: {},
    extraReducers: (builder) => {
        builder


            // --------------------------------- for campagin creation--------------------------------------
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


            //------------------------------- delete email campaign---------------------------------------------
            .addCase(deleteEmailCampaign.pending, (state) => {
                state.loading = true
            })
            .addCase(deleteEmailCampaign.fulfilled, (state, action) => {
                state.loading = false
                // console.log(action.payload.result)
                const campaign = action.payload.result
                // state.campaign.push(action.payload.result)
                state.campaign = state.campaign.filter((camp) => camp.id !== Number(campaign.id))


            })
            .addCase(deleteEmailCampaign.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            //------------------------------------- fetching verified mails------------------------------------------
            .addCase(fetchVerifiedMails.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchVerifiedMails.fulfilled, (state, action) => {
                state.loading = false
                state.verifiedEmails = action.payload.result
            })
            .addCase(fetchVerifiedMails.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            // -------------- fetching verified domains--------------------------------------------------
            .addCase(fetchVerifiedDomains.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchVerifiedDomains.fulfilled, (state, action) => {
                state.loading = false

                state.verifiedDomains = action.payload.result
                // console.log(state.verifiedDomains)
            })
            .addCase(fetchVerifiedDomains.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })


            //----------------------------------for email verification to ses----------------------------
            .addCase(EmailVerify_Req.pending, (state) => {
                state.loading = true
            })
            .addCase(EmailVerify_Req.fulfilled, (state, action) => {
                state.loading = false;

                const newEmail = action?.payload?.result?.data;
                if (!newEmail) return;

                // Ensure array exists
                const existingEmails = state.verifiedEmails || [];

                // 🔍 Check duplicate (by email string or id)
                const alreadyExists = existingEmails.some(
                    (item) => item.email === newEmail.email
                );

                if (alreadyExists) return;

                state.verifiedEmails = [...existingEmails, newEmail];
            })

            .addCase(EmailVerify_Req.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })


            // -------------------------------------for email verification status checking ses -------------------------
            .addCase(EmailVerify_Status.pending, (state) => {
                state.loading = true
            })
            .addCase(EmailVerify_Status.fulfilled, (state, action) => {
                state.loading = false;
                console.log(action.payload)
                if (action?.payload?.result?.status === "Success") {
                    const result = action?.payload?.result.updatedMail;
                    console.log(result)

                    // Ensure array exists
                    const existingEmails = state.verifiedEmails || [];

                    // 🔍 Check duplicate (by email string or id)
                    const emailIndex = existingEmails.findIndex(
                        (item) => item.email === result.email
                    );

                    if (emailIndex !== -1) {
                        state.verifiedEmails[emailIndex] = result;
                    }

                }



            })

            .addCase(EmailVerify_Status.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })


                   //----------------------------------for domain req verification to ses----------------------------
            .addCase(DomainVerify_Req.pending, (state) => {
                state.loading = true
            })
            .addCase(DomainVerify_Req.fulfilled, (state, action) => {
                state.loading = false;

                const newDomain = action?.payload?.result?.data;
                if (!newDomain) return;

                // 🔍 Check duplicate (by email string or id)
                const alreadyExists = state.verifiedDomains.some(
                    (item) => item.domain === newDomain.domain
                );

                if (alreadyExists) return;

                state.verifiedDomains = [...state.verifiedDomains, newDomain];
            })

            .addCase(DomainVerify_Req.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            //----------------------------- for domain verification status checking------------------------------------
            .addCase(DomainVerify_Status.pending, (state) => {
                state.loading = true
            })
            .addCase(DomainVerify_Status.fulfilled, (state, action) => {
                state.loading = false;
                // console.log(action.payload)
                if (action?.payload?.result?.success) {
                    const result = action?.payload?.result?.updatedDomain;
                    console.log(result)



                    // 🔍 Check duplicate (by email string or id)
                    const domainIndex = state.verifiedDomains.findIndex(
                        (item) => item.domain === result.domain
                    );
                    console.log(domainIndex)
                    if (domainIndex !== -1) {
                        state.verifiedDomains[domainIndex] = result;
                        console.log("here i am ", state.verifiedDomains)
                    }

                }



            })

            .addCase(DomainVerify_Status.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })




            //------------------------------------- -- fetch email campaigns---------------------------------------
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

            //---------------------------------------------    fetch email templates---------------------------------------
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


            //------------------------------------------ for email template creation---------------------------------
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

            // ---------------------------   for email template edit--------------------------------------------------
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