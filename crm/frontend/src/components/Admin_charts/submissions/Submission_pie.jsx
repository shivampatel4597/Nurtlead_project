import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const Submission_pie = ({ submissions }) => {
  // Count statuses
  const result = submissions.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, { closed: 0, inprogress: 0, converted: 0 });

  const values = [result.closed || 0, result.inprogress || 0, result.converted || 0];
  const hasData = values.some(v => v > 0);

  // If no data, show dummy slice
  const data = hasData
    ? {
        labels: ['Closed', 'In Progress', 'Converted'],
        datasets: [
          {
            label: 'Submissions',
            data: values,
            backgroundColor: ['#e60026', '#f39c12', '#3498db'],
            borderWidth: 2,
            hoverOffset: 8,
          },
        ],
      }
    : {
        labels: ['No Data'],
        datasets: [
          {
            label: 'Submissions',
            data: [1], // just a placeholder value
            backgroundColor: ['#d1d5db'], // light gray
            borderWidth: 2,
          },
        ],
      };

  const options = {
    responsive: true,
    cutout: '80%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#000' }
      },
      title: {
        display: true,
        text: 'Submission Status',
        color: 'black',
        font: { size: 19, weight: 'bold' }
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            hasData
              ? `${context.label}: ${context.parsed}`
              : 'No submissions'
        }
      }
    }
  };

  return (
    <div className='w-full h-[400px] md:h-[350px] p-4 rounded-lg flex items-center justify-center'>
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default Submission_pie;
