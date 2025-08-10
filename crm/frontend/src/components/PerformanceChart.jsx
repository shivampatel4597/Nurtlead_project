import React from 'react';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip
);

const PerformanceChart = ({ leads, customers, submissions }) => {
  console.log("in perf", leads, customers, submissions);

  const data = {
    labels: leads?.labels || [], // Use actual date labels
    datasets: [
      {
        label: 'Leads',
        data: leads?.counts || [],
        borderColor: 'rgb(255, 99, 132)',
        tension: 0.4,
        fill: false,
        pointRadius: 4,
        pointBorderWidth: 2,
      },
      {
        label: 'Submissions',
        data: submissions?.counts || [],
        borderColor: 'rgb(54, 162, 235)',
        tension: 0.4,
        fill: false,
        pointRadius: 4,
        pointBorderWidth: 2,
      },
      {
        label: 'Customers',
        data: customers?.counts || [],
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.4,
        fill: false,
        pointRadius: 4,
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#fff',
          usePointStyle: true,
          pointStyle: 'circle',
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
        ticks: {
          color: '#cbd5e1',
        },
        grid: {
          color: '#334155',
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: '#cbd5e1',
        },
        grid: {
          color: '#334155',
        },
      },
    },
  };

  return (
    <div className="shadow-md p-4 rounded-md w-full h-96 min-w-0">
      <div className="w-full h-[calc(100%-2.5rem)]">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default PerformanceChart;
