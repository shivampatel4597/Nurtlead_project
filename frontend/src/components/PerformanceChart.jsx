import React from 'react';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register chart components
ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler
);

const PerformanceChart = ({ performance, loading }) => {
 

  // ✅ Safely extract arrays (avoid map errors)
  const labels = Array.isArray(performance) ? performance.map((d) => d.label) : [];
  const leads = Array.isArray(performance) ? performance.map((d) => d.leads || 0) : [];
  const submissions = Array.isArray(performance) ? performance.map((d) => d.submissions || 0) : [];
  const customers = Array.isArray(performance) ? performance.map((d) => d.customers || 0) : [];

  // ✅ Totals with fallback
  const totalLeads = leads.reduce((sum, val) => sum + val, 0);
  const totalSubmissions = submissions.reduce((sum, val) => sum + val, 0);
  const totalCustomers = customers.reduce((sum, val) => sum + val, 0);

  // 🌀 Shimmer / skeleton while loading
  if (loading) {
    return (
      <div className="shadow-xl rounded-b-md bg-white w-full h-96 flex items-center justify-center">
        <div className="w-[90%] h-72 animate-pulse flex flex-col justify-between">
          {/* Title shimmer */}
          <div className="h-5 w-32 bg-gray-200 rounded mb-6"></div>

          {/* Chart lines shimmer */}
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-4 bg-gray-200 rounded w-full"
                style={{ width: `${90 - i * 10}%` }}
              ></div>
            ))}
          </div>

          {/* Axis labels shimmer */}
          <div className="mt-6 flex justify-between">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-3 w-8 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 🧠 Fallback if data is empty
  if (!Array.isArray(performance) || performance.length === 0) {
    return (
      <div className="shadow-xl rounded-b-md bg-white w-full h-96 flex items-center justify-center">
        <p className="text-gray-500">No performance data available</p>
      </div>
    );
  }

  // 📊 Chart data
  const data = {
    labels,
datasets: [
  {
    label: 'Leads',
    data: leads,
    borderColor: '#e54a48',
    backgroundColor: 'rgba(229, 74, 72, 0.2)', // softer fill
    tension: 0.45,
    fill: true,

    borderWidth: 3,
    pointRadius: 0,          // cleaner line
    pointHoverRadius: 6,
  },
  {
    label: 'Submissions',
    data: submissions,
    borderColor: '#36a2eb',
    backgroundColor: 'rgba(54, 162, 235, 0.15)',
    tension: 0.45,
    fill: true,              // enable fill
    borderWidth: 2,

    pointRadius: 0,
    pointHoverRadius: 6,
  },
  {
    label: 'Customers',
    data: customers,
    borderColor: '#4bc0c0',
    backgroundColor: 'rgba(75, 192, 192, 0.15)',
    tension: 0.45,
    fill: true,              // enable fill
    borderWidth: 2,

    pointRadius: 0,
    pointHoverRadius: 6,
  },
],

  };

  // ⚙️ Chart options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#111827',
          font: { size: 14, weight: '600' },
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
    scales: {
      x: {
        ticks: { color: '#6b7280', font: { size: 12 } },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
      y: {
        beginAtZero: true,
        ticks: { color: '#6b7280', font: { size: 12 } },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
    },
  };

  // ✅ Final render
  return (
    <div className="shadow-xl rounded-b-md bg-white w-full h-96">
      {/* Totals */}
      <div className="flex justify-center items-center pt-4 space-x-8 text-sm font-medium text-gray-700">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-pink-500 rounded-full"></span>
          <span>
            Leads:{' '}
            <span className="font-semibold text-pink-600">{totalLeads}</span>
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
          <span>
            Submissions:{' '}
            <span className="font-semibold text-blue-600">
              {totalSubmissions}
            </span>
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-teal-500 rounded-full"></span>
          <span>
            Customers:{' '}
            <span className="font-semibold text-teal-600">{totalCustomers}</span>
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-[calc(100%-2.5rem)] p-6">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default PerformanceChart;
