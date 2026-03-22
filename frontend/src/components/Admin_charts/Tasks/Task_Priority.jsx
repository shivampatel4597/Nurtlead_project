import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);


const Task_Priority = ({tasks}) => {

      const result =  tasks.reduce((acc, item) => {
    acc[item.priority] = (acc[item.priority] || 0) + 1;
    return acc;
  }, { high: 0, medium: 0, low: 0 });

  const data = {
    labels: ['High', 'Medium', 'Low'],
    datasets: [
      {
        label: 'Tasks ',
        data: [result.high, result.medium, result.low],
      backgroundColor: ['#e60026', '#f39c12', '#3498db'],
        barThickness: 40,
        categoryPercentage: 0.5,
        barPercentage: 0.4
      },
    ],
  };

  const options = {
    indexAxis: 'x', // horizontal bar chart use 'y'
    responsive: true,
    maintainAspectRatio: false, // ✅ allows full height
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Task Priority',
        color: '#fff',
        font: { size: 18 }
      }
    },
    scales: {
      x: {
        grid: { color: '#444' },
        ticks: { color: '#fff' }
      },
      y: {
        grid: { display: false },
        ticks: { color: '#fff' }
      }
    },
    elements: {
      bar: { barThickness: 30 }
    }
  };

  return (
     <div className="w-full h-[400px] md:h-[350px] p-4  rounded-lg flex items-center justify-center">
       <Bar data={data} options={options} />
     </div>
   );
}

export default Task_Priority