import React from "react";

const funnelData = [
  {
    title: "Leads",
    count: 2847,
    percent: "100%",
    dropOff: "-25%",
    color: "yellow-400",
    textColor: "text-yellow-500",
    border: "border-yellow-400",
  },
  {
    title: "In Progress",
    count: 2135,
    percent: "75%",
    dropOff: "-45%",
    color: "orange-400",
    textColor: "text-orange-500",
    border: "border-orange-400",
  },
  {
    title: "Converted",
    count: 1174,
    percent: "41%",
    dropOff: "-12%",
    color: "blue-400",
    textColor: "text-blue-500",
    border: "border-blue-400",
  },
  {
    title: "Retained",
    count: 1033,
    percent: "36%",
    dropOff: null, // No drop-off for the last one
    color: "green-400",
    textColor: "text-green-500",
    border: "border-green-400",
  },
];

const FunnelCard = ({ title, count, percent, dropOff, textColor, border }) => (
  <div
    className={`border-2 ${border} rounded-lg p-3 bg-white shadow-sm relative text-sm`}
  >
    <h3 className="font-semibold text-gray-800">{title}</h3>
    <div className={`text-xl font-bold ${textColor}`}>{count}</div>
    <p className="text-gray-500 text-xs">{percent} of total</p>
    {dropOff && (
      <div className="absolute top-2 right-2 bg-red-100 text-red-500 text-[10px] px-2 py-0.5 rounded-full">
        {dropOff} drop-off
      </div>
    )}
  </div>
);

export const SubmissionsDetails = () => {
  return (
    <div className="max-w-4xl mx-auto  border-1 p-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Submission Funnel</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {funnelData.map((item, index) => (
          <FunnelCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
};
