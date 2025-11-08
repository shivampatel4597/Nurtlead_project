import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const CompanyStatusDonut = ({ totalCompanies }) => {
  // Count companies by status
  const result = totalCompanies.reduce(
    (acc, item) => {
      const status = item.company?.status;
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    },
    { active: 0, inactive: 0, suspended: 0 }
  );

  const { active, inactive, suspended } = result;

  // Chart data
  const data = {
    labels: ["Active", "Inactive", "Suspended"],
    datasets: [
      {
        label: "Companies",
        data: [active, inactive, suspended],
        backgroundColor: ["#22c55e", "#facc15", "#ef4444"], // green, yellow, red
        borderColor: ["#16a34a", "#eab308", "#dc2626"],
        borderWidth: 2,
        hoverOffset: 12,
      },
    ],
  };

  // Chart options
  const options = {
    maintainAspectRatio: false,
    cutout: "65%", // donut thickness
    plugins: {
    legend: {
  position: "bottom", // 👈 keeps it below chart
  labels: {
    boxWidth: 16,
    padding: 12,
    font: {
      size: 12,
    },
    color: "#374151", // gray-700
  },
},

      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#111827", // gray-900
        bodyColor: "#374151", // gray-700
        borderColor: "#e5e7eb", // gray-200
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
      },
    },
  };

  return (
<div className="relative flex flex-col items-center bg-white shadow-lg rounded-2xl p-4 w-full">
  <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-4">
    Company Status
  </h2>

  {/* Chart Wrapper */}
<div className="relative w-full flex justify-center items-center">
  <div className="w-[220px] h-[220px] sm:w-[280px] sm:h-[280px]">
    <Doughnut data={data} options={options} />
  </div>
  
  {/* Center Text */}
  <div className="absolute text-center">
    <p className="text-xl font-bold text-gray-900">
      {active + inactive + suspended}
    </p>
    <p className="text-gray-500 text-sm">Total</p>
  </div>
</div>


  {/* Legend below donut */}
  <div className="flex justify-center gap-4 mt-4 text-sm sm:text-base">
    <div className="flex items-center gap-1">
      <span className="w-3 h-3 bg-green-500 rounded-full"></span> Active
    </div>
    <div className="flex items-center gap-1">
      <span className="w-3 h-3 bg-yellow-400 rounded-full"></span> Inactive
    </div>
    <div className="flex items-center gap-1">
      <span className="w-3 h-3 bg-red-500 rounded-full"></span> Suspended
    </div>
  </div>
</div>


  );
};

export default CompanyStatusDonut;
