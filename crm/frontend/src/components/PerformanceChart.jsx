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

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler
);

const PerformanceChart = ({ leads, customers, submissions }) => {
  const data = {
    labels: leads?.labels || [],
    datasets: [
      {
        label: 'Leads',
        data: leads?.counts || [],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        tension: 0.4,
        fill: false,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#fff',
        pointBorderColor: 'rgb(255, 99, 132)',
        pointBorderWidth: 2,
      },
      {
        label: 'Submissions',
        data: submissions?.counts || [],
        borderColor: 'rgb(54, 162, 235)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        tension: 0.4,
        fill: false,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#fff',
        pointBorderColor: 'rgb(54, 162, 235)',
        pointBorderWidth: 2,
      },
      {
        label: 'Customers',
        data: customers?.counts || [],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.1)',
        tension: 0.4,
        fill: false,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#fff',
        pointBorderColor: 'rgb(75, 192, 192)',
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
          color: '#111827', // Tailwind gray-900
          font: {
            size: 14,
            weight: '600',
          },
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#111827',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: 10,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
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
          color: '#6b7280', // Tailwind gray-500
          font: { size: 12 },
        },
        grid: {
          color: 'rgba(0,0,0,0.05)', // subtle grid
          borderColor: '#d1d5db', // Tailwind gray-300
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: '#6b7280',
          font: { size: 12 },
        },
        grid: {
          color: 'rgba(0,0,0,0.05)',
          borderColor: '#d1d5db',
        },
      },
    },
  };

  return (
    <div className="shadow-xl  rounded-t-none rounded-b-md bg-white w-full h-96 min-w-0">
  
      <div className="w-full h-[calc(100%-2.5rem)] p-6 ">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default PerformanceChart;
