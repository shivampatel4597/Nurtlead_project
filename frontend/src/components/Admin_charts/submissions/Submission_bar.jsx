import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register Bar chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  Title
);

const SubmissionBar = ({ submissions }) => {
  const values = [
    submissions?.closed || 0,
    submissions?.inProgress || 0,
    submissions?.converted || 0,
  ];

  const hasData = values.some(v => v > 0);

  const data = {
    labels: ['Closed', 'In Progress', 'Converted'],
    datasets: [
      {
        label: 'Submissions',
        data: hasData ? values : [0, 0, 0],
        backgroundColor: ['#2563eb', '#f59e0b', '#10b981'],
        borderRadius: 8,
        barThickness: 40,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Submission Status',
        font: { size: 18, weight: 'bold' },
        color: 'black',
        padding: { bottom: 16 },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.parsed.y}`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#111827',
          font: { size: 13, weight: '600' },
        },
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: '#6b7280',
        },
        grid: {
          color: 'rgba(0,0,0,0.08)',
        },
      },
    },
  };

  return (
    <div className="w-full h-[380px] bg-white rounded-lg p-4">
      <Bar data={data} options={options} />
    </div>
  );
};

export default SubmissionBar;
