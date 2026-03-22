import React, { useRef, useState, useMemo } from "react";
import EmailEditor from "react-email-editor";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";

import {
  createEmailTemplate,
updateEmailTemplate
} from "../redux/features/EmailSlice";

const DesignEmail_Template = () => {
  const editorRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { search } = useLocation();           
  const query = new URLSearchParams(search);   
  const templateId = query.get("templateId");  
  const campaignId = query.get("campaignId");     

  const isEditMode = Boolean(templateId);

  const templates = useSelector(
    (state) => state.email.emailTemplates || {}
  );

  const chosenTemplate = useMemo(() => {
    return [
      ...(templates?.companyTemplates || []),
      ...(templates?.defaultTemplates || []),
    ].find((t) => t.id === Number(templateId));
  }, [templates, templateId]);

  const [templateName, setTemplateName] = useState(
    chosenTemplate?.name || ""
  );
  const [loading, setLoading] = useState(false);

  // ✅ Load existing design (edit mode)
  const onReady = () => {
    if (isEditMode && chosenTemplate?.design) {
      editorRef.current.editor.loadDesign(chosenTemplate.design);
    }
  };

  // ✅ Save (Create / Update)
  const saveTemplate = () => {
    editorRef.current.editor.exportHtml(async ({ design, html }) => {
      if (!templateName) {
        toast.error("Please enter template name");
        return;
      }

      setLoading(true);

      try {
        if (isEditMode) {
          // ✅ UPDATE
          await dispatch(
            updateEmailTemplate({
              templateId: Number(templateId),
              html,
              design,
            })
          ).unwrap();

          toast.success("Template updated successfully");
navigate(`/campaign_setup?campaignId=${campaignId}&templateId=${templateId}`)
        } else {
          // ✅ CREATE
          await dispatch(
            createEmailTemplate({
              templateName,
              html,
              design,
            })
          ).unwrap();

          toast.success("Template created successfully");
          setTemplateName("");
          navigate(`/template_designs?campaignId=${campaignId}`);
        }

        
      } catch (error) {
        toast.error("Failed to save template");
        console.error(error);
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div>
      {/* ---------- TOP BAR ---------- */}
      <div className="p-2.5 bg-[#f8fafc] border-b flex items-center justify-between gap-2.5">
        {
            isEditMode ? <h2 className="text-xl font-semibold">Edit Template</h2> :
            <input
          type="text"
          value={templateName}
          onChange={(e) => setTemplateName(e.target.value)}
          placeholder="Name your template"
          className="w-3/5 px-4 py-2 border border-gray-600 rounded-md"
        />
        }
        

        <button
          onClick={saveTemplate}
          disabled={loading}
          className="w-1/5 px-3 py-2 bg-black text-white rounded-md flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <LoaderCircle className="animate-spin w-5 h-5" />
              Saving...
            </>
          ) : isEditMode ? (
            "Update Template"
          ) : (
            "Save Template"
          )}
        </button>
      </div>

      {/* ---------- EMAIL EDITOR ---------- */}
      <div style={{ height: "100vh" }}>
        <EmailEditor ref={editorRef} onReady={onReady} />
      </div>
    </div>
  );
};

export default DesignEmail_Template;
