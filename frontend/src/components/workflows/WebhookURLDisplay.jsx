import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const WebhookURLDisplay = ({webhookUrl, setWebhookResponseLoader, setIsCopiedUrl}) => {
  const [copied, setCopied] = useState(false);
  
 

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(webhookUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      setIsCopiedUrl(true)
      setWebhookResponseLoader(true)
      
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="w-full mx-auto p-6 bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Webhook URL</h2>
      
      {/* URL Display Box */}
      <div className="mb-6">
        <div className="flex items-center gap-3 p-4 bg-gray-50 border border-gray-300 rounded-lg">
          <div className="flex-1">
            <p className="text-sm text-gray-600 break-all font-mono">
              {webhookUrl}
            </p>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-green-600">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-gray-600" />
                <span className="text-gray-600">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Instructions Section */}
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Follow the steps below:
        </h3>
        
        <ol className="list-decimal list-inside space-y-3 text-gray-700">
          <li className="pb-2">
            <span className="font-medium">Copy the webhook URL above</span>
            <p className="text-sm text-gray-600 ml-6 mt-1">
              Click the copy button to copy the webhook URL to your clipboard
            </p>
          </li>
          
          <li className="pb-2">
            <span className="font-medium">Paste in your application</span>
            <p className="text-sm text-gray-600 ml-6 mt-1">
              Go to your external application and paste this URL in the webhook configuration section
            </p>
          </li>
          
          <li className="pb-2">
            <span className="font-medium">Configure events</span>
            <p className="text-sm text-gray-600 ml-6 mt-1">
              Set up the specific events that should trigger this webhook in your application settings
            </p>
          </li>
          
          <li className="pb-2">
            <span className="font-medium">Test the connection</span>
            <p className="text-sm text-gray-600 ml-6 mt-1">
              Send a test webhook to verify the connection is working properly
            </p>
          </li>
        </ol>
      </div>
    </div>
  );
};

export default WebhookURLDisplay;