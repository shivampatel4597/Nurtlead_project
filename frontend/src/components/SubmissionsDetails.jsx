import React from "react";

export const SubmissionsDetails = ({ submissions, submissionLoading }) => {
  if (submissionLoading) {
    // 🌟 Shimmer (Skeleton) Loading UI
    console.log("inside shimmer effect")
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="border border-gray-200 border-l-[5px] rounded-lg p-4 bg-white shadow-md animate-pulse"
          >
            <div className="h-5 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-gray-300 rounded w-1/3 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  const { totalSubmissions = 0, inProgress = 0, converted = 0, closed = 0 } =
    submissions;

  const calculatePercent = (count) =>
    totalSubmissions > 0 ? ((count / totalSubmissions) * 100).toFixed(1) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {/* Total Submissions */}
      <div className="border border-blue-400 border-[3px] rounded-lg p-4 bg-white shadow-md text-left">
        <h3 className="font-semibold text-gray-800 ml-3">Total Submissions</h3>
        <div className="text-2xl font-bold text-red-500 ml-3 mt-2">
          {totalSubmissions}
        </div>
        <p className="text-gray-500 text-sm ml-3">100%</p>
      </div>

      {/* In Progress */}
      <div className="border border-gray-200 border-l-[5px] border-l-yellow-400 rounded-lg p-4 bg-white shadow-md text-left">
        <h3 className="font-semibold text-gray-800 ml-3">IN PROGRESS</h3>
        <div className="text-2xl font-bold text-yellow-500 ml-3 mt-2">
          {inProgress}
        </div>
        <p className="text-gray-500 text-sm ml-3">
          {calculatePercent(inProgress)}% of total
        </p>
      </div>

      {/* Converted */}
      <div className="border border-gray-200 border-l-[5px] border-l-orange-400 rounded-lg p-4 bg-white shadow-md text-left">
        <h3 className="font-semibold text-gray-800 ml-3">CONVERTED</h3>
        <div className="text-2xl font-bold text-orange-500 ml-3 mt-2">
          {converted}
        </div>
        <p className="text-gray-500 text-sm ml-3">
          {calculatePercent(converted)}% of total
        </p>
      </div>

      {/* Closed */}
      <div className="border border-gray-200 border-l-[5px] border-l-green-400 rounded-lg p-4 bg-white shadow-md text-left">
        <h3 className="font-semibold text-gray-800 ml-3">CLOSED</h3>
        <div className="text-2xl font-bold text-green-500 ml-3 mt-2">
          {closed}
        </div>
        <p className="text-gray-500 text-sm ml-3">
          {calculatePercent(closed)}% of total
        </p>
      </div>
    </div>
  );
};
