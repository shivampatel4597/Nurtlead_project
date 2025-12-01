import React, { useRef, useState } from "react";
import EmailEditor from "react-email-editor";
import { createEmailTemplate } from "../redux/features/EmailSlice";
import { useDispatch } from "react-redux";
import { LoaderCircle, X } from 'lucide-react';
import { toast } from 'react-toastify';
import { useLocation } from 'react-router-dom';
import { useSelector } from "react-redux";


const DesignEmail_Template = ({ templateJson }) => {
    const editorRef = useRef(null);
    const dispatch = useDispatch()
    const { search } = useLocation();
    const query = new URLSearchParams(search);
    const campaignId = query.get("campaignId");
    const templateId = query.get("templateId")
    const [templateName, setTemplateName] = useState("")
    const [loading, setLoading] = React.useState(false)
    const templates = useSelector(state => state.email.emailTemplates || {});


   const chosen_template = [
    ...(templates?.companyTemplates || []),
    ...(templates?.defaultTemplates || [])
].find((template) => template.id === Number(templateId));

console.log(chosen_template)
    // Load template when editor is ready
    const onReady = () => {
        if (chosen_template?.design) {
            let design = chosen_template.design
            editorRef.current.editor.loadDesign(design);
        }
    };


    // Export final HTML + JSON
    const saveTemplate = () => {
        editorRef.current.editor.exportHtml(async (data) => {

            const { design, html } = data;
            if (!templateName) {
                alert("Please name your template")

            } else {
                setLoading(true)
                const result = await dispatch(createEmailTemplate({ html, design, templateName })).unwrap()
                if (result.success) {
                    setLoading(false)
                    setTemplateName("")
                    toast.success("Email template created.")
                }
            }

        });
    };

    // Save JSON Template Only
    //   const saveDesign = () => {
    //     editorRef.current.editor.saveDesign((design) => {
    //       console.log("Saved JSON Design:", design);
    //       if (onSave) onSave({ design });
    //     });
    //   };



    return (

        <div>
            {/* Top Toolbar */}
            <div className="p-2.5 bg-[#f8fafc] border-b border-[#e5e7eb] flex items-center justify-between gap-2.5">
                <input
                    type="text"
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                    placeholder="Name your template."
                    className="w-3/5  px-4 py-2 text-gray-700 border border-gray-600 rounded-md focus:outline-none"
                />
                <button
                    className="w-1/5 px-3 py-2 bg-black text-white rounded-md hover:bg-black/80 cursor-pointer flex items-center justify-center gap-2"
                    onClick={saveTemplate}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <LoaderCircle className="animate-spin w-5 h-5" />
                            <span>Saving...</span>
                        </>
                    ) : (
                        "Save Template"
                    )}
                </button>





            </div>

            <div style={styles.container}>



                {/* Unlayer Editor */}
                <div >
                    <EmailEditor ref={editorRef} onReady={onReady} />
                </div>
            </div>
        </div>

    );
};

const styles = {
    container: {
        height: "100vh",
        display: "flex",
        flexDirection: "column",
    },
    toolbar: {
        padding: "10px",
        background: "#f8fafc",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",       // camelCase
        justifyContent: "flex-end", // string value
        gap: "10px",

    }
    ,
    btn: {
        padding: "8px 14px",
        border: "1px solid #d1d5db",
        background: "white",
        borderRadius: "8px",
        cursor: "pointer",
    },
    btnPrimary: {
        padding: "8px 14px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
    },
    editorWrapper: {
        flex: 1,
    },
};

export default DesignEmail_Template;
