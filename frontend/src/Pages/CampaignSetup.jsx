import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const CampaignSetup = () => {

  const navigate = useNavigate()
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const campaignId = query.get("campaignId");
  const rawTemplateId = query.get("templateId")
  const templateId = rawTemplateId && rawTemplateId !=="null" ? Number(rawTemplateId) : null;
  const templates = useSelector(state => state.email.emailTemplates || {});
  const emailCampaign = useSelector(state => state.email.campaign || []);

  const chosen_template = [...templates?.companyTemplates, ...templates?.defaultTemplates]?.find((template) => template.id === Number(templateId))
  const campaign = emailCampaign.find((campaign) => campaign.id === Number(campaignId))
  // console.log(chosen_template)
  // console.log(campaign)
  return (
    <>

      <div className="w-full h-screen flex bg-[#f8f6f3] ">

        {/* LEFT SIDE — EMAIL PREVIEW */}
        <div className="flex-1  p-6 overflow-y-auto">
            <h2 className="text-xl text-left font-bold mb-4">Subject: <span className='text-gray-500'>{campaign.title}</span></h2>
          <div className="max-w-3xl mx-auto bg-white border-1  border-red-500 rounded-xl shadow p-6 mb-30">

            {chosen_template?.html ? <div
              className=" border overflow-y-auto overflow-x-auto  "
              dangerouslySetInnerHTML={{ __html: chosen_template?.html }}
            /> : <div className=" flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 p-6 rounded-xl shadow-lg">

              {/* Heading */}
              <h1 className="text-4xl font-bold text-gray-800 mb-4 tracking-wide text-center">
                Choose Your Template
              </h1>

              {/* Sub-heading */}
              <p className="text-gray-600 text-lg mb-10 max-w-xl text-center">
                Select a professional template to get started quickly.
                Customize it later the way you want!
              </p>

              {/* Button */}
              <button
                   onClick={() => navigate(`/template_designs?campaignId=${campaignId}`)}
                className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full 
               text-lg font-semibold shadow-lg transform hover:scale-105 
               transition-all duration-300 cursor-pointer"
              >
                Choose Template
              </button>


            </div>
            }

          </div>
        </div>


        {/* RIGHT SIDE — DETAILS PANEL */}
{campaign?.status === "DRAFT" && templateId &&  (<div className="w-[320px] border-l bg-white p-6 overflow-y-auto">

        

          <div className="space-y-4">






            {/* change template */}
            <button
              className="w-full py-3 rounded-xl border border-gray-300 cursor-pointer hover:bg-black/10 hover:text-black"
              onClick={() => navigate(`/template_designs?campaignId=${campaignId}`)}
            >
              Change Template
            </button>
            {/* edit template */}
            <button
              className="w-full py-3 rounded-xl border border-gray-300 cursor-pointer text-white bg-blue-500 hover:bg-blue-300 "

              onClick={() => navigate(`/design_email_template?campaignId=${campaignId}&templateId=${templateId}`)}
            >
              Edit Template
            </button>
            {/* send emails */}
            <button onClick={() => navigate(`/campaign_mails_share?campaignId=${campaignId}&templateId=${templateId}`)} className="w-full bg-black text-white py-3 rounded-xl mt-4 cursor-pointer">
              Continue
            </button>



          </div>

        </div> )}
{campaign?.status === "COMPLETED" &&  (<div className="w-[320px] border-l bg-white p-6 overflow-y-auto">
    <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-green-50 border border-green-200">
    <p className="text-sm text-gray-600">Mails send</p>
    <h2 className="text-2xl font-semibold text-green-700">
      {campaign?.totalMails || 0}
    </h2>
  </div>

  <div className="p-4 rounded-xl bg-green-50 border border-green-200">
    <p className="text-sm text-gray-600">Delivered</p>
    <h2 className="text-2xl font-semibold text-green-700">
      {campaign?.stats?.delivery || 0}
    </h2>
  </div>

  <div className="p-4 rounded-xl bg-red-50 border border-red-200">
    <p className="text-sm text-gray-600">Bounced</p>
    <h2 className="text-2xl font-semibold text-red-700">
      {campaign?.stats?.bounce|| 0}
    </h2>
  </div>

  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
    <p className="text-sm text-gray-600">Opened</p>
    <h2 className="text-2xl font-semibold text-blue-700">
      {campaign?.stats?.open || 0}
    </h2>
  </div>

  <div className="p-4 rounded-xl bg-yellow-50 border border-yellow-200">
    <p className="text-sm text-gray-600">Clicked</p>
    <h2 className="text-2xl font-semibold text-yellow-700">
      {campaign?.stats?.click || 0}
    </h2>
  </div>

</div>


        </div> )}
       
      </div>
    </>
  )
}

export default CampaignSetup