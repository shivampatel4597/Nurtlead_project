import React from "react";
import { Bar } from "react-chartjs-2";
import { DollarSign } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const SubscriptionPlanDistribution = () => {
  const plans = [
    { name: "Enterprise", companies: 12, revenue: 59880, color: "bg-gray-800" },
    { name: "Pro", companies: 34, revenue: 45220, color: "bg-gray-600" },
    { name: "Basic", companies: 89, revenue: 22350, color: "bg-gray-400" },
    { name: "Trial", companies: 23, revenue: 0, color: "bg-gray-200" },
  ];

  const totalRevenue = plans.reduce((acc, p) => acc + p.revenue, 0);

  return (
    <div className="bg-white text-black rounded-xl shadow-md p-6 w-full max-w-7xl  mt-5">
      <h2 className="text-lg font-semibold flex items-center gap-2 mb-6">
        <span className="p-1 rounded-full bg-gray-100 shadow-md"><DollarSign color={"blue"}/></span>
        Subscription Plan Distribution
      </h2>

      <div className="space-y-6">
        {plans.map((plan, idx) => {
          const percentage = totalRevenue
            ? ((plan.revenue / totalRevenue) * 100).toFixed(1)
            : 0;

          return (
            <div
              key={idx}
              className="flex items-center justify-between gap-4"
            >
              {/* Left side (plan name + companies) */}
              <div className="flex flex-col md:flex-row items-center gap-2 w-1/3">
                <span
                  className={`w-3 h-3 rounded-full hidden md:block ${plan.color}`}
                ></span>
                <span className="font-medium">{plan.name}</span>
                <span className="text-sm text-blue-500">
                  ({plan.companies} companies)
                </span>
              </div>

              {/* Middle bar */}
              <div className="flex-1 bg-gray-200 h-2 rounded">
                <div
                  className={`h-2 rounded ${plan.color}`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>

              {/* Right side (revenue + percentage) */}
              <div className="text-right w-1/4">
                <p className="font-semibold">
                  {plan.revenue > 0 ? `$${plan.revenue.toLocaleString()}` : "Trial"}
                </p>
                <p className="text-sm text-gray-500">{percentage}% of revenue</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Revenue */}
      <div className="mt-8 border-t pt-4 flex justify-between items-center">
        <span className="font-semibold">Total Revenue</span>
        <span className="font-bold text-xl">
          ${totalRevenue.toLocaleString()}
        </span>
      </div>
    </div>
  );
};

export default SubscriptionPlanDistribution;
