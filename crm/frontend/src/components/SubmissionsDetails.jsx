import React, { useEffect, useState } from "react";
import { SubmissionFunnel } from "../../utils/SubmissionFunnel";


const defaultFunnelData = [

  {
    title: "INPROGRESS",
    count: 0,
    percent: "0%",
    textColor: "text-yellow-500",
    border: "border-yellow-500",
  },
  {
    title: "CONVERTED",
    count: 0,
    percent: "0%",
    textColor: "text-orange-500",
    border: "border-orange-500",
  },
  {
    title: "CLOSED",
    count: 0,
    percent: "0%",
    textColor: "text-green-500",
    border: "border-green-500",
  },
];

const FunnelCard = ({ title, count, percent, dropOff, textColor, border }) => (
  <div
    className={`border-l-4 ${border} rounded-lg p-3 bg-white shadow-sm relative text-sm shadow-gray-400`}
  >
    <h3 className="font-semibold text-gray-800">{title.toUpperCase()}</h3>
    <div className={`text-xl font-bold ${textColor}`}>{count}</div>
    <p className="text-gray-500 text-xs">{percent} of total</p>
    {dropOff && (
      <div className="absolute top-2 right-2 bg-red-100 text-red-500 text-[10px] px-2 py-0.5 rounded-full">
        {dropOff} drop-off
      </div>
    )}
  </div>
);

export const SubmissionsDetails = ({ submissions }) => {
  const [funnelData, setFunnelData] = useState([]);

  useEffect(() => {
    if (Array.isArray(submissions) && submissions.length > 0) {
      const data = SubmissionFunnel(submissions);  // ← capture return value
      setFunnelData(data);                         // ← update state
    } else {
      setFunnelData(defaultFunnelData); // Optional: Clear data if submissions becomes empty
    }
  }, [submissions]);

  return (
    <div>
      <div className="max-w-4xl mx-auto p-4">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-7">

            {/* FOR TOTAL */}
              <div
    className={`border-3 border-blue-400 rounded-lg p-3 bg-white shadow-sm relative text-sm shadow-gray-400`}
  >
    <h3 className="font-semibold text-gray-800">Total Submissions</h3>
    <div className={`text-xl font-bold text-red-400`}>  {Array.isArray(submissions) ? submissions.length : 0}</div>
    <p className="text-gray-500 text-xs">100%</p>
    {/* {dropOff && (
      <div className="absolute top-2 right-2 bg-red-100 text-red-500 text-[10px] px-2 py-0.5 rounded-full">
        {dropOff} drop-off
      </div>
    )} */}
  </div>
          {funnelData.map((item, index) => (
            <FunnelCard key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};
