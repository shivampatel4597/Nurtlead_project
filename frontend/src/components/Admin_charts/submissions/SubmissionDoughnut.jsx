import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { PieChart } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend);

const SubmissionPieChart = ({ submissions }) => {

  console.log(submissions)
  const {
    closed = 0,
    inProgress = 0,
    converted = 0,
  } = submissions || {};

  const hasData = closed > 0 || inProgress > 0 || converted > 0;

  const data = {
    labels: ["Closed", "In Progress", "Converted"],
    datasets: [
      {
        data: [closed, inProgress, converted],
        backgroundColor: ["#22c55e", "#facc15", "#3b82f6"],
        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="bg-white rounded-3xl h-[380px] w-full p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        Submission Status
      </h3>

      {/* ✅ EMPTY STATE */}
      {!hasData ? (
        <div className="flex flex-col items-center justify-center h-[300px] text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <PieChart className="text-gray-400" size={28} />
          </div>
          <p className="text-gray-700 font-semibold">No submissions yet</p>
          <p className="text-gray-500 text-sm">
            Data will appear once submissions are created
          </p>
        </div>
      ) : (
        /* ✅ CHART */
        <div className="relative h-[300px]">
          <Doughnut data={data} options={options} />
        </div>
      )}
    </div>
  );
};

export default SubmissionPieChart;
