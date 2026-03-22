import React from "react";
import { Button } from "@/components/ui/button";

const WebhookConfig = ({ app, event }) => {
    
  const webhookUrl = `https://api.myapp.com/webhooks/${app.name.toLowerCase()}/user123`;

  return (
    <div className="border p-4 rounded-md bg-muted/30">
      <h3 className="font-medium mb-2">{event.name}</h3>
      <p className="text-sm mb-2">{event.description}</p>
      <p className="text-xs text-muted-foreground mb-3">
        Copy this webhook URL and paste it into your {app.name} settings:  
      </p>
      <div className="flex items-center justify-between border p-2 rounded-md bg-white">
        <code className="text-xs">{webhookUrl}</code>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => navigator.clipboard.writeText(webhookUrl)}
        >
          Copy
        </Button>
      </div>
    </div>
  );
};

export default WebhookConfig;
