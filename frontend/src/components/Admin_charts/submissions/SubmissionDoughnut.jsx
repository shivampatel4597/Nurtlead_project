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
  const {
    closed = 0,
    inProgress = 0,
    converted = 0,
    totalSubmissions = 0,
  } = submissions || {};

  const hasData = totalSubmissions > 0;

  // 🔢 Percentage calculations
  const closedPercent = totalSubmissions
    ? Math.round((closed / totalSubmissions) * 100)
    : 0;

  const inProgressPercent = totalSubmissions
    ? Math.round((inProgress / totalSubmissions) * 100)
    : 0;

  const convertedPercent = totalSubmissions
    ? Math.round((converted / totalSubmissions) * 100)
    : 0;

  // 🧠 Common chart options
  const options = {
    cutout: "70%",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
  };

  // 📊 Chart data creator
  const chartData = (value, color) => ({
    labels: ["Value", "Remaining"],
    datasets: [
      {
        data: [value, 100 - value],
        backgroundColor: [color, "#e5e7eb"],
        borderWidth: 0,
      },
    ],
  });

  return (
    <div className="bg-white rounded-3xl h-[380px] w-full p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Submission Status
      </h3>

      {/* ✅ EMPTY STATE */}
      {!hasData ? (
        <div className="flex flex-col items-center justify-center h-[280px] text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <PieChart className="text-gray-400" size={28} />
          </div>
          <p className="text-gray-700 font-semibold">
            No submissions yet
          </p>
          <p className="text-gray-500 text-sm">
            Data will appear once submissions are created
          </p>
        </div>
      ) : (
        /* ✅ 4 GRAPHS */
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-6">
          
          {/* TOTAL */}
          <div className="flex flex-col items-center">
            <div className="relative w-50 h-50">
              <Doughnut
                data={chartData(100, "#6366f1")}
                options={options}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-semibold">100%</span>
                <span className="text-xs text-gray-500">
                  {totalSubmissions}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm font-medium">Total</p>
          </div>

          {/* CLOSED */}
          <div className="flex flex-col items-center">
            <div className="relative w-50 h-50">
              <Doughnut
                data={chartData(closedPercent, "#22c55e")}
                options={options}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-semibold">
                  {closedPercent}%
                </span>
                <span className="text-xs text-gray-500">
                  {closed}/{totalSubmissions}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm font-medium">Closed</p>
          </div>

          {/* IN PROGRESS */}
          <div className="flex flex-col items-center">
            <div className="relative w-50 h-50">
              <Doughnut
                data={chartData(inProgressPercent, "#facc15")}
                options={options}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-semibold">
                  {inProgressPercent}%
                </span>
                <span className="text-xs text-gray-500">
                  {inProgress}/{totalSubmissions}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm font-medium">In Progress</p>
          </div>

          {/* CONVERTED */}
          <div className="flex flex-col items-center">
            <div className="relative w-50 h-50">
              <Doughnut
                data={chartData(convertedPercent, "#3b82f6")}
                options={options}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-semibold">
                  {convertedPercent}%
                </span>
                <span className="text-xs text-gray-500">
                  {converted}/{totalSubmissions}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm font-medium">Converted</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmissionPieChart;
