import React from "react";
import { X, Copy } from "lucide-react";
import { toast } from "react-toastify";

const DnsRecords = ({ records, onClose, openDnsModel,  }) => {
  // if (!records) return null;

  const copy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
 <div
  className={`fixed inset-0 z-50 flex items-center justify-center
  transition-all duration-300
  ${openDnsModel ? "opacity-100 visible" : "opacity-0 invisible"}`}
>
  {/* Overlay */}
  <div
    className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60 backdrop-blur-sm"
    onClick={onClose}
  />

  {/* Modal */}
  <div
    className={`relative w-[90%] max-w-4xl max-h-[85vh] overflow-hidden
    rounded-2xl shadow-2xl bg-white
    transform transition-all duration-300
    ${openDnsModel ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}`}
  >
    {/* Header */}
    <div className="flex items-center justify-between px-6 py-4
      bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
      <div>
        <h2 className="text-xl font-semibold">
          DNS Records
        </h2>
        <p className="text-sm text-white/80">
          Verify your domain in minutes
        </p>
      </div>

      <button
        onClick={onClose}
        className="p-2 rounded-full hover:bg-white/20 transition"
      >
        <X className="w-5 h-5" />
      </button>
    </div>

    {/* Body */}
    <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(85vh-70px)]">
      
      {/* Info Card */}
      <div className="rounded-xl border border-blue-100 bg-gradient-to-r
        from-blue-50 to-indigo-50 p-4 text-sm text-gray-700">
        <span className="font-semibold text-blue-700">Step 1:</span>  
        Add the following DNS records to your domain provider  
        <span className="font-medium">
          (Hostinger, GoDaddy, Cloudflare)
        </span>.
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">
                Type
              </th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">
                Name
              </th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">
                Value
              </th>
              <th className="px-4 py-3 text-center font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {records?.map((r, i) => (
              <tr key={i} className="hover:bg-blue-50/50 transition">
                <td className="px-4 py-3 font-semibold text-indigo-700">
                  {r.type}
                </td>
                <td className="px-4 py-3 text-gray-800">
                  {r.name}
                </td>
                <td className="px-4 py-3 text-gray-600 break-all">
                  {r.value}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => copy(r.value)}
                    className="inline-flex items-center gap-2 px-4 py-2
                    rounded-full bg-gradient-to-r from-blue-600 to-indigo-600
                    text-white text-xs font-semibold
                    hover:from-blue-700 hover:to-indigo-700
                    shadow-md transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-start gap-3 rounded-xl
        bg-yellow-50 border border-yellow-200 p-4 text-sm text-yellow-800">
        <span className="text-lg">⏱</span>
        <p>
          DNS propagation can take up to
          <span className="font-semibold"> 24 hours</span>.
          After adding records, click
          <span className="font-semibold"> Refresh</span> to verify.
        </p>
      </div>
    </div>
  </div>
</div>



  );
};

export default DnsRecords;
