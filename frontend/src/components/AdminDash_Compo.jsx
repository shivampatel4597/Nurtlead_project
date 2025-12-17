import React from 'react'

import Submission_pie from './Admin_charts/submissions/Submission_pie'

import PerformanRangeSelector from './PerformanRangeSelector'

import PerformanceChart from './PerformanceChart'
// import { chartFiltered_data } from '../../utils/chartFiltered_data'/
import { useState, useEffect } from 'react'
import { subDays, format } from 'date-fns'
import { SubmissionsDetails } from './SubmissionsDetails'
import CalendarToday from './CalendarToday'
import WeeklyTaskSnapshot from './WeeklyTaskSnapshot'
import AllotedTaskSnapshot from './AllotedTaskSnapshot'
import { useDispatch, useSelector } from 'react-redux'
import { admin_dashboard_cards, admin_dashboard_performance } from '../redux/features/Admin_das_slice'
import { admin_dashboard_submissions } from '../redux/features/Admin_das_slice'
import { Send, Users, FileText } from 'lucide-react'
import { isBefore } from 'date-fns';



const AdminDash_Compo = ({ role, userInfo }) => {

  const dispatch = useDispatch()
  const { performance = [], loading } = useSelector((state) => state.adminDashboard);
  const { submission, submissionLoading } = useSelector((state) => state.adminDashboard);
  const { cards, cardsLoading } = useSelector((state) => state.adminDashboard)



  const [performanceRange, setPerformanceRange] = useState({ performance: { rangeType: '7days' } })
  const [submissionRange, setSubmissionRange] = useState({ submission: { rangeType: '7days' } })

  // ✅ Fixed: Separate functions, not nested
  const PerformanceRange_Change = (name, obj) => {
 
    setPerformanceRange((prev) => ({
      ...prev,
      [name]: obj,
    }))
  }

  const SubmissionRange_Change = (name, obj) => {
    console.log(name, obj)
    setSubmissionRange((prev) => ({
      ...prev,
      [name]: obj,
    }))
    // console.log(submissionRange)
  }

  // const filterStats = stats.filter((stat) => stat.roles.includes(role))

  // fetch performance only when performanceRange changes
  useEffect(() => {
    dispatch(admin_dashboard_performance(performanceRange));
  }, [performanceRange]);

  // fetch submission only when submissionRange changes
  useEffect(() => {
    dispatch(admin_dashboard_submissions(submissionRange));
  }, [submissionRange]);

  // fetchcards
  useEffect(() => {
    dispatch(admin_dashboard_cards())
  }, [])

  // Admin stats
  const stats = [
    {
      title: "Total Leads",
      value: cards?.leadsCount || 0,
      bg: "bg-[#5492F7]",
      borderColor: "border-blue-500",
      icon: <Send size={68} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Total Customers",
      value: cards?.customersCount || 0,
      bg: "bg-green-500",
      borderColor: "border-green-500",
      icon: <Users size={68} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Total Submissions",
      value: cards?.submissionsCount || 0,
      bg: "bg-purple-500",
      borderColor: "border-purple-700",
      icon: <FileText size={68} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Created Task",
      value: cards?.createdTask?.length || 0,
      bg: "bg-yellow-500",
      borderColor: "border-yellow-500",
      icon: <FileText size={68} color="white" />,
      roles: ["admin", "manager"],
    },
 {
  title: "Allotted Tasks",
  value: cards?.allottedTask?.length || 0,
  bg: "bg-red-700",
  borderColor: "border-red-700",
  icon: <FileText size={68} color="white" />,
  roles: ["manager", "employee"],
  details: {
    highPriority:
      cards?.allottedTask?.filter(
        (task) => task.priority?.toLowerCase() === "high"
      ).length,
    overdue: cards?.allottedTask?.filter((task) =>
      isBefore(new Date(task.dueDate), new Date())
    ).length,
  },
}

  ];


  return (
    <>
      <div>

             <div className="flex items-start justify-between gap-3 py-8 text-white rounded-md">
        <h1 className="text-2xl lg:text-4xl inline font-['Playfair_Display'] text-black mb-3">
          WELCOME BACK - <span className="text-gray-600 ">{userInfo?.name}</span>
        </h1>




        <div className="px-6 py-2 bg-red-600 text-md text-white rounded-full tracking-wider ">
          {userInfo?.role?.toUpperCase()}
        </div>

      </div>



      <hr className="border-t border-gray-700" />
        {/* cards stats */}
 
<div>
  {cardsLoading ? (
    // 🔹 Shimmer effect while loading
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 mt-6">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="rounded-2xl p-4 flex flex-col gap-4 animate-pulse bg-gray-100 shadow-md shadow-gray-300"
        >
          {/* icon shimmer */}
          <div className="w-12 h-12 bg-gray-300 rounded-md"></div>

          {/* text shimmer */}
          <div className="space-y-3 w-full">
            <div className="h-4 bg-gray-300 rounded w-2/3"></div>
            <div className="h-6 bg-gray-300 rounded w-1/3"></div>
          </div>

          {/* table shimmer */}
          <div className="mt-4 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-full"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
          </div>
        </div>
      ))}
    </div>
  ) : (
    // 🔹 Actual data once loaded
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 mt-6">
      {stats
        .filter((card) => card.roles.includes(role))
        .map((card, index) => (
          <div
            key={index}
            className={`group rounded-2xl p-4 flex items-center justify-center 
              transition-all duration-300 ease-in-out transform hover:scale-105 border-l-6 ${card.borderColor} shadow-md shadow-gray-400`}
          >
            <div className="flex flex-col items-start gap-4 w-full h-full text-black ">
              <div className="flex items-center justify-between gap-20 w-full ">
                <div
                  className={`w-12 h-12 flex items-center justify-center rounded-md p-2 
                    backdrop-blur-md ${card.bg} text-white text-2xl shadow-md
                    group-hover:scale-110 transition-transform duration-300`}
                >
                  {card.icon}
                </div>
              </div>

              <div className="w-full flex items-start justify-between ">
                <div>
                  <h4 className="text-black text-md font-semibold tracking-wide">
                    {card.title}
                  </h4>
                  <p className="text-4xl font-bold text-black">{card.value}</p>
                </div>

                <div className="flex flex-col items-start border border-white/30 gap-3 p-2 rounded">
                  {card.details && (
                    <table className="text-white text-sm border border-white/30 border-collapse w-full">
                      <tbody>
                        {card.details.highPriority !== undefined && (
                          <tr className="border border-black">
                            <td className="border border-black px-2 py-1 bg-red-500">
                              <span className="bg-red-500 text-white px-1 py-[0.5] font-semibold rounded-sm">
                                High
                              </span>
                            </td>
                            <td className="border border-black bg-yellow-200 text-black px-2 py-1">
                              {card.details.highPriority}
                            </td>
                          </tr>
                        )}
                        {card.details.overdue !== undefined && (
                          <tr className="border border-black">
                            <td className="border border-black px-2 py-1 bg-red-500">
                              <span className="bg-red-500 text-white px-1 py-[0.5] font-semibold rounded-sm">
                                Overdue
                              </span>
                            </td>
                            <td className="border border-black bg-yellow-200 text-black px-2 py-1">
                              {card.details.overdue}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  )}
</div>




        {/* ----------------performance matrices */}
        <div className="mt-10 text-white w-full rounded-md bg-white border-1">
          <h2 className="text-center lg:text-xl font-bold text-gray-800 mt-5">Workflow Performance </h2>
          <div className="flex flex-col md:flex-row items-center justify-between py-2 px-6 ">
            <div className="w-full mb-2">
              <PerformanRangeSelector name="performance" onRangeChange={PerformanceRange_Change} />
            </div>
          </div>
          <hr className="border-1" />
          <PerformanceChart performance={performance} loading={loading} />
        </div>

        {/* ------------------------submission---------------------------- */}
        {/* for submissions  */}
        <div className='mt-10 bg-white shadow-md  rounded-sm border-1 '>
          <h2 className="text-center lg:text-xl font-bold text-gray-800 mt-8 ">
            Submissions
          </h2>


          <div className='w-full p-6 mb-2'><PerformanRangeSelector name="submission" onRangeChange={SubmissionRange_Change} /></div>


          <div className='w-full flex flex-col md:flex-row items-center justify-between gap-16 p-6'>

            <div className='w-full lg:w-1/2    border border-gray-300 rounded-md p-6 bg-white' >
              <h2 className="text-xl  text-center font-bold text-gray-800 mb-6">Submission Funnel</h2>
              <SubmissionsDetails submissions={submission} submissionLoading={submissionLoading} />
              <div>

              </div>
            </div>

            <div className='w-full lg:w-1/2 shadow-md shadow-gray-400 rounded-sm'>
              <Submission_pie submissions={submission} submissionLoading={submissionLoading} />
            </div>
          </div>
        </div>


        {/* for calender and task */}
 <div className='w-full flex flex-col md:flex-row items-center justify-between gap-16 p-6  '>
    <div className='w-full lg:w-1/2'>
      {/* <h1 className="text-xl font-semibold text-center text-black">Calander Events</h1> */}
      <CalendarToday/>
    </div>

  {/* for assigned task and alloted task */}
  {role === "admin" ? (
  <div className='w-full lg:w-1/2'>
    {/* <h1 className="text-xl font-semibold text-center text-black">Task Snapshot</h1> */}
    {cards?.createdTask ? (
      <WeeklyTaskSnapshot tasks={cards.createdTask} />
    ) : (
      <p className="text-center text-gray-500 mt-4">Loading tasks...</p>
    )}
  </div>
) : (
  <div className='w-full lg:w-1/2'>
    {/* <h1 className="text-xl font-semibold text-center text-black">Task Snapshot</h1> */}
    {cards?.allottedTask ? (
      <AllotedTaskSnapshot tasks={cards.allottedTask} />
    ) : (
      <p className="text-center text-gray-500 mt-4">Loading tasks...</p>
    )}
  </div>
)}


    
  </div>
</div>
        
   
    </>
  )
}

export default AdminDash_Compo
