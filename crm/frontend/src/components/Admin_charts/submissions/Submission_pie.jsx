import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

// Register necessary Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend, Title);

const Submission_pie = ({ submissions }) => {
  // Count priorities
  const result = submissions.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  },  { active: 0, inactive: 0, pending: 0, converted:0 });

  const data = {
    labels: [ "Active",'Inactive',"Pending", "Converted"],
    datasets: [
      {
        label: 'Submissions',
        data: [result.active, result.inactive, result.pending, result.converted],
        backgroundColor: ['#e60026', '#f39c12', '#3498db', '#B6F500'],
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: '80%', // controls donut thickness (percentage of radius)
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#fff'
        }
      },
      title: {
        display: true,
        text: 'Submission Status',
        color: '#fff',
        font: {
          size: 18,
          weight: 'bold'
        }
      }
    }
  };

  return(

<div className='w-full h-[400px] md:h-[350px] flex items-center justify-center p-4 bg-[#1a1a2e] rounded-lg overflow-hidden'>
<Doughnut data={data} options={options} />
</div>

  ) 
};

export default Submission_pie;
