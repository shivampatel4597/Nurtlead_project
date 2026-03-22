import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { editEmailCampaign } from "../redux/features/EmailSlice";
import { LoaderCircle, X } from 'lucide-react';
import { useState } from "react";
const Template_designs = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const { search } = useLocation();
    const query = new URLSearchParams(search);
    const campaignId = query.get("campaignId");
    // FETCH TEMPLATES FROM STORE
    const templates = useSelector(state => state.email.emailTemplates || {});
    const loading = useSelector(state => state.email.loading)
    const [selectTemplateLoader, setSelectTemplateLoader] = useState(false)
    const [loadingCardId, setLoadingCardId] = useState(null);
    console.log(templates)



    const handleTemplateSelect = async (id) => {

        if(!id || !campaignId) return
        setLoadingCardId(id);  // show loader on this card
        try {

            console.log(id, campaignId)
            const result = await dispatch(
              editEmailCampaign({ templateId: id, campaignId })
            ).unwrap();

            navigate(`/campaign_setup?campaignId=${campaignId}&templateId=${id}`);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingCardId(null);  // hide loader
        }
    };


    // TEMPLATE CARD (INLINE)
    const TemplateCard = ({ htmlContent, title, id }) => {
        const isLoading = loadingCardId === id;

        return (
            <div
              
                className={`border rounded-xl shadow-sm p-4 bg-white transition  relative`}
            >
                <div className="flex items-center justify-end mb-1 "><button className="cursor-pointer "><X size={15} color="red"/></button></div>


                {/* Loader overlay */}
                {isLoading && (
                    <div className="absolute inset-0 bg-white/70 flex items-center justify-center rounded-xl z-50">
                        <LoaderCircle className="animate-spin h-8 w-8 text-blue-600" />
                    </div>
                )}

                {/* PREVIEW AREA */}
                <div   onClick={() => !isLoading && handleTemplateSelect(id)} className="w-full h-[150px] bg-gray-100 rounded-md overflow-hidden relative flex justify-center hover:cursor-pointer hover:shadow-lg transition-shadow">
                    <iframe
                        srcDoc={htmlContent}
                        className="absolute top-0"
                        style={{
                            width: "600px",
                            height: "400px",
                            transform: "scale(0.35)",
                            transformOrigin: "top",
                            border: 0,
                            pointerEvents: "none"
                        }}
                    />
                </div>

                <h2 className="mt-3 font-semibold text-sm text-gray-700">{title}</h2>
            </div>
        );
    };


    const TemplateCardShimmer = () => (
        <div className="border rounded-xl shadow-sm p-4 bg-white animate-pulse">

            {/* Preview area shimmer */}
            <div className="w-full h-[150px] bg-gray-200 rounded-md mb-3"></div>

            {/* Title shimmer */}
            <div className="h-5 w-1/2 bg-gray-200 rounded"></div>

        </div>
    );




    return (
        <div className="p-10 w-full max-w-screen-xl mx-auto ">
            <div className="flex items-center justify-between ">
                <h1 className="text-3xl font-bold mb-10">Choose a template for your broadcast</h1>
                <button
                    className="px-3 py-2 rounded-md border border-gray-300 cursor-pointer text-white text-sm bg-blue-500 hover:bg-blue-300 "

                    onClick={() => navigate(`/design_email_template?campaignId=${campaignId}`)}
                >
                    Create Template
                </button>
            </div>


            {/* COMPANY TEMPLATES */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Your Templates</h2>

                {loading ? (
                    /* SHIMMER GRID */
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <TemplateCardShimmer key={i} />
                        ))}
                    </div>
                ) : templates?.companyTemplates?.length > 0 ? (
                    /* TEMPLATE GRID */
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {templates.companyTemplates.map((t) => (
                            <TemplateCard
                                key={t.id}
                                htmlContent={t.html}
                                title={t.name}
                                id={t.id}

                            />
                        ))}
                    </div>
                ) : (
                    /* EMPTY STATE */
                    <div className="py-6 text-gray-600 text-lg text-center ">
                        <p className="font-semibold italic">Create your first email template</p>
                    </div>
                )}
            </section>

            {/* DEFAULT TEMPLATES */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Starting Points</h2>

                {loading ? (
                    /* SHIMMER GRID FOR DEFAULT TEMPLATES */
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <TemplateCardShimmer key={i} />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {templates?.defaultTemplates?.map((t) => (
                            <TemplateCard
                                key={t.id}
                                htmlContent={t.html}
                                title={t.name}
                                id={t.id}

                            />
                        ))}
                    </div>
                )}
            </section>
        </div>

    );
};

export default Template_designs;
