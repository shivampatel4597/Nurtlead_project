import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import AppSelector from "./AppSelector";
import EventSelector from "./EventSelector";
import { useSelector, useDispatch } from "react-redux";
import { getApps } from "../../redux/features/ThirdParty_app_slice";
import WebhookURLDisplay from "./WebhookURLDisplay";
import { Loader2 } from "lucide-react";
import WebhookResponse from "./WebhookResponse";

const TriggerEvent = ({ workflow }) => {
  const dispatch = useDispatch();
  const { workflow_id } = useParams();

  const [isLoading, setIsLoading] = useState(false);
  const [webhookResponseLoader, setWebhookResponseLoader] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [isSelecting, setIsSelecting] = useState(true);
  const [hasCopiedUrl, setIsCopiedUrl] = useState(false)
  const [hasMappedFields, setHasMappedFields] = useState(null)

  const appsList = useSelector(state => state.thirdpartyapp.apps).flat();
  const initializedRef = useRef(false);

  useEffect(() => {
    dispatch(getApps());
  }, [dispatch]);

  // CRITICAL FIX: Initialize from workflow data only once
  useEffect(() => {
    if (workflow && !initializedRef.current) {
      // console.log("🔄 INITIALIZING FROM WORKFLOW DATA:", {
      //   app: workflow?.AppConnection?.app,
      //   event: workflow?.triggerConfig?.eventName,
      //   webhook: workflow?.triggerConfig?.webhookUrl
      // });

      setSelectedApp(workflow?.AppConnection?.app || null);
      setSelectedEvent(workflow?.triggerConfig?.eventName || "");
      setWebhookUrl(workflow?.triggerConfig?.webhookUrl || "");
      setIsSelecting(!workflow?.AppConnection?.app);
      setHasMappedFields(workflow?.triggerConfig?.fieldMappings || null)
      
      initializedRef.current = true;
    }
  }, [workflow]);

  // Reset only when user manually changes app (not from workflow data)
  const previousAppRef = useRef(null);
  
  useEffect(() => {
    if (previousAppRef.current && selectedApp && 
        previousAppRef.current.id !== selectedApp.id) {
      console.log("🔄 USER CHANGED APP - RESETTING EVENT");
      setSelectedEvent("");
      setWebhookUrl("");
      setIsLoading(false);
    }
    previousAppRef.current = selectedApp;
  }, [selectedApp]);

  console.log("🎯 CURRENT STATE:", {
    selectedApp: selectedApp?.name,
    selectedEvent,
    webhookUrl,
    isSelecting
  });

  return (
    <div className="p-8 space-y-6">
      <Card className="p-4">
        <CardHeader>
          {selectedApp ? (
            <CardTitle>{selectedApp.name}</CardTitle>
          ) : (
            <CardTitle>1. Choose Your First Application: Trigger</CardTitle>
          )}
        </CardHeader>

        <CardContent className="space-y-4">
          <AppSelector 
            appsList={appsList} 
            onSelect={setSelectedApp} 
            selectedApp={selectedApp} 
            isSelecting={isSelecting} 
            setIsSelecting={setIsSelecting} 
          />
          
          {selectedApp && !isSelecting && (
            <EventSelector 
              app={selectedApp} 
              onSelectEvent={setSelectedEvent} 
              selectedEvent={selectedEvent}
              workflow_id={workflow_id} 
              setWebhookUrl={setWebhookUrl}
              setIsLoading={setIsLoading}
            />
          )}
          
          {isLoading && (
            <div className="flex items-center justify-center mt-6">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
            </div>
          )}
          
          {webhookUrl && !isLoading && !isSelecting && (
            <WebhookURLDisplay webhookUrl={webhookUrl} setWebhookResponseLoader={setWebhookResponseLoader} setIsCopiedUrl={setIsCopiedUrl} />
          )}

   {hasMappedFields?.isActive ? (
<div className="mt-6 p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
  <h3 className="text-gray-800 font-semibold mb-5">
    Mapped Webhook Fields
  </h3>
  
 
    <div className="flex flex-wrap gap-2">
      {hasMappedFields && hasMappedFields.fields.map((field, index) => (
        <span
          key={index}
          className="px-3 py-1 bg-blue-50 text-blue-800 rounded-sm text-sm font-medium shadow-sm border border-blue-200 hover:bg-blue-100 transition-all cursor-pointer"
          title={field} // tooltip in case of long key
        >
          {field}
        </span>
      ))}
    </div>

</div>


) : (
 hasCopiedUrl && (<WebhookResponse setWebhookResponseLoader={setWebhookResponseLoader} setHasMappedFields={setHasMappedFields} />)
)}





        </CardContent>
      </Card>
    </div>
  );
};

export default TriggerEvent;