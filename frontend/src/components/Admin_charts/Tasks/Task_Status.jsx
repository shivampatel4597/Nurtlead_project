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

const Task_Status = ({ tasks }) => {
  // Count priorities
  const result = tasks.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  },  {  pending: 0, inprogress:0, completed:0 });

  const data = {
    labels: ["Pending","Inprogress", "Completed"],
    datasets: [
      {
        label: 'Tasks',
        data: [result.pending, result.inprogress, result.completed],
        backgroundColor: ['#e60026', '#f39c12', '#3498db'],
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
        text: 'Task Status',
        color: '#fff',
        font: {
          size: 18,
          weight: 'bold'
        }
      }
    }
  };

  return(

<div className='w-full h-[400px] md:h-[350px] p-4  rounded-lg flex items-center justify-center'>
<Doughnut data={data} options={options} />
</div>

  ) 
};

export default Task_Status;
