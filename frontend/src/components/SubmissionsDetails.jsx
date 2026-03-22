import React from "react";

export const SubmissionsDetails = ({ submissions, submissionLoading }) => {
  if (submissionLoading) {
    // 🌟 Shimmer (Skeleton) Loading UI
  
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

  {/* TOTAL SUBMISSIONS */}
  <div className="border-4 border-blue-500 rounded-3xl bg-blue-50 p-6 shadow-sm">


    <h3 className="text-sm font-semibold text-gray-600 tracking-wide ml-3">
      TOTAL SUBMISSIONS
    </h3>

    <div className="text-4xl font-bold text-blue-600 ml-3 mt-3">
      {totalSubmissions}
    </div>

    <p className="text-gray-500 text-sm ml-3 mt-1">
      100%
    </p>
  </div>

  {/* IN PROGRESS */}
  <div className="   border-l-4 border-yellow-500 rounded-3xl bg-yellow-50 p-6 shadow-sm">
  

    <h3 className="text-sm font-semibold text-gray-600 tracking-wide ml-3">
      IN PROGRESS
    </h3>

    <div className="text-4xl font-bold text-yellow-500 ml-3 mt-3">
      {inProgress}
    </div>

    <p className="text-gray-500 text-sm ml-3 mt-1">
      {calculatePercent(inProgress)}% of total
    </p>
  </div>

  {/* CONVERTED */}
  <div className="border-l-4 border-red-500 rounded-3xl bg-red-50 p-6 shadow-sm">
 

    <h3 className="text-sm font-semibold text-gray-600 tracking-wide ml-3">
      CONVERTED
    </h3>

    <div className="text-4xl font-bold text-red-500 ml-3 mt-3">
      {converted}
    </div>

    <p className="text-gray-500 text-sm ml-3 mt-1">
      {calculatePercent(converted)}% of total
    </p>
  </div>

  {/* CLOSED */}
  <div className="border-l-4 border-green-500 rounded-3xl bg-green-50 p-6 shadow-sm">
   

    <h3 className="text-sm font-semibold text-gray-600 tracking-wide ml-3">
      CLOSED
    </h3>

    <div className="text-4xl font-bold text-green-500 ml-3 mt-3">
      {closed}
    </div>

    <p className="text-gray-500 text-sm ml-3 mt-1">
      {calculatePercent(closed)}% of total
    </p>
  </div>

</div>

  );
};
