import React, { useEffect, useState } from "react";
import socket from '../../../config/Socket_io_Client'
import { useSelector } from "react-redux";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { updatedWebhook_fields } from "../../redux/features/Workflow_Slice";

const WebhookResponse = ({ setWebhookResponseLoader, setHasMappedFields }) => {
  const dispatch = useDispatch();
  const user_info = useSelector((state) => state.auth.user);
  const userId = user_info?.id;

  const [isConnected, setIsConnected] = useState(socket.connected);
  const [response, setResponse] = useState(null);
  const [fieldMappingsConfigId, setFieldMappingsConfigId] = useState(null);
  const [mappedFields, setMappedFields] = useState([]);

  // Track connection state for UI only
  useEffect(() => {
    const updateConnectionState = () => setIsConnected(socket.connected);

    socket.on("connect", updateConnectionState);
    socket.on("disconnect", updateConnectionState);

    return () => {
      socket.off("connect", updateConnectionState);
      socket.off("disconnect", updateConnectionState);
    };
  }, []);

  // Join room and listen for webhook responses
  useEffect(() => {
    if (!userId) return;

    const joinRoom = () => {
      socket.emit("webhook-response-room", String(userId));
      console.log("🔗 Joined webhook room:", userId);
    };

    // Join room on mount or when already connected
    if (socket.connected) {
      joinRoom();
    }

    // Rejoin room on reconnection
    socket.on("connect", joinRoom);

    const onWebhookPayload = (data) => {
      console.log("✅ Webhook payload received:", data);
      setWebhookResponseLoader(false);
      setResponse(data.webhookPayload);
      setFieldMappingsConfigId(data.fieldMappingsConfigId);
    };

    socket.on("webhook-response-payload", onWebhookPayload);

    return () => {
      socket.off("connect", joinRoom);
      socket.off("webhook-response-payload", onWebhookPayload);
    };
  }, [userId, setWebhookResponseLoader]);


  // Format response into mapped fields
  useEffect(() => {
    if (response) {
      const formatted = Object.entries(response).map(([key, value]) => ({
        key,
        value,
        selected: false
      }));
      setMappedFields(formatted);
    }
  }, [response]);

  const handleSelect = (index, checked) => {
    const updated = [...mappedFields];
    updated[index].selected = checked;
    setMappedFields(updated);
  };

  const handleKeyChange = (index, newKeyName) => {
    const updated = [...mappedFields];
    updated[index].key = newKeyName;
    setMappedFields(updated);
  };

  const handleSubmit = async () => {
    const selectedFields = mappedFields.filter((field) => field.selected === true);
    const fields = selectedFields.map((item) => item.key.toLowerCase());

    const res = await dispatch(
      updatedWebhook_fields({ fieldMappingsConfigId, fieldDetails: fields })
    ).unwrap();

    setHasMappedFields(res.result);
  };

  return (
    <div className="">
      <Card className="p-4">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Webhook Response Fields</span>
            <span className="text-sm font-normal">
              {isConnected ? (
                <span className="text-green-600">🟢 Connected</span>
              ) : (
                <span className="text-red-600">🔴 Disconnected</span>
              )}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {mappedFields.length > 0 ? (
            <div className="space-y-3">
              {mappedFields.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
                >
                  <div className="flex items-center gap-3 w-1/3">
                    <Checkbox
                      checked={item.selected}
                      onCheckedChange={(checked) => handleSelect(index, checked)}
                    />
                    <Input
                      value={item.key}
                      onChange={(e) => handleKeyChange(index, e.target.value)}
                      className="w-1/2"
                    />
                  </div>
                  <div className="text-gray-600 text-sm truncate w-1/2 text-left">
                    {String(item.value)}
                  </div>
                </div>
              ))}
              <div className="pt-4">
                <Button onClick={handleSubmit} className="w-full cursor-pointer">
                  Send Selected Fields
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
              <span className="font-medium text-blue-600">
                {isConnected
                  ? "Waiting for Webhook Response..."
                  : "Connecting to server..."}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default WebhookResponse;