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

const Customers_pie = ({ customers }) => {
  // Count priorities
  const result = customers.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {  inactive: 0, converted:0 });

  const data = {
    labels: [ 'Inactive', "Converted"],
    datasets: [
      {
        label: 'Customers',
        data: [result.inactive, result.converted],
        backgroundColor: ['#3498db', '#B6F500'],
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
        text: 'Customer Status',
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

export default Customers_pie;
