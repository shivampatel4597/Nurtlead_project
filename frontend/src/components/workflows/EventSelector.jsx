import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDispatch } from "react-redux";
import { triggerWorkflowEvent } from "../../redux/features/Workflow_Slice";

const EventSelector = ({
  app,
  onSelectEvent,
  workflow_id,
  setWebhookUrl,
  setIsLoading,
  selectedEvent
}) => {
  const dispatch = useDispatch();
  
  // Filter triggers
  const triggers = app?.appEvent?.filter(e => e.eventType === "trigger") || [];

  const handleEvent = async (eventName) => {
    // console.log("🎯 Event selected in UI:", eventName);
    
    // Handle empty selection
    if (!eventName) {
      onSelectEvent("");
      setWebhookUrl("");
      return;
    }

    const event = triggers.find(e => e.eventName === eventName);
    if (!event) {
      console.error("❌ Event not found in triggers:", eventName);
      return;
    }

    onSelectEvent(eventName);

    try {
      setIsLoading(true);
      const res = await dispatch(triggerWorkflowEvent({ 
        ...event, 
        workflowId: workflow_id 
      })).unwrap();
      
      if (res?.success) {
        setWebhookUrl(res.result.webhookUrl);
      }
    } catch (error) {
      console.error("❌ Failed to trigger event:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // CRITICAL: Ensure we always have a valid string value
  const selectValue = selectedEvent && triggers.some(t => t.eventName === selectedEvent) 
    ? selectedEvent 
    : "";

  // console.log("🔍 EventSelector Debug:", {
  //   selectedEvent,
  //   selectValue,
  //   availableTriggers: triggers.map(t => t.eventName),
  //   isValid: triggers.some(t => t.eventName === selectedEvent)
  // });

  return (
    <div>
      <label className="block text-sm font-medium mb-2">Trigger Event</label>
      <Select
        value={selectValue}
        onValueChange={handleEvent}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select event" />
        </SelectTrigger>
        <SelectContent>
          {triggers.map((eve, idx) => (
            <SelectItem key={`${eve.eventName}-${idx}`} value={eve.eventName}>
              {eve.eventName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {/* Debug info - remove in production */}
      {/* <div className="mt-2 p-2 bg-gray-100 rounded text-xs">
        <div>Selected Value: <strong>"{selectValue}"</strong></div>
        <div>Available: {triggers.map(t => t.eventName).join(", ")}</div>
        <div>Matches: {triggers.some(t => t.eventName === selectedEvent) ? "YES" : "NO"}</div>
      </div> */}
    </div>
  );
};

export default EventSelector;