import React from 'react'

import SubmissionDoughnut from './Admin_charts/submissions/SubmissionDoughnut'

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
import { PrimaryDashboardcards, PrimaryDashboardPerformance } from '../redux/features/Admin_das_slice'
import { admin_dashboard_submissions } from '../redux/features/Admin_das_slice'
import { Send, Users, FileText } from 'lucide-react'
import { isBefore } from 'date-fns';





const Primarydashboard = () => {

  const userInfo = useSelector((state) => state.auth.user);
  const role = userInfo?.role.toLowerCase();

  const dispatch = useDispatch()
  const { primaryDashboardPerformance: performance, loading } = useSelector((state) => state.adminDashboard);
  const { submission, submissionLoading } = useSelector((state) => state.adminDashboard);
  const { primaryDashboardCards: cards, cardsLoading } = useSelector((state) => state.adminDashboard)

 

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

    dispatch(PrimaryDashboardPerformance(performanceRange));
  }, [performanceRange]);

  // fetch submission only when submissionRange changes
  useEffect(() => {
    dispatch(admin_dashboard_submissions(submissionRange));
  }, [submissionRange]);

  // fetchcards
  useEffect(() => {
    dispatch(PrimaryDashboardcards())
  }, [])

  // Admin stats
  const stats = [
    {
      title: "Total Leads",
      value: cards?.leadsCount || 0,
      bg: "bg-blue-50",
      borderColor: "border-pink-500",
      icon: <Send size={28} className="text-blue-500" />,

      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Total Customers",
      value: cards?.customersCount || 0,
      bg: "bg-green-50",
      borderColor: "border-green-500",
      icon: <Users size={28} className="text-green-500" />,

      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Total Submissions",
      value: cards?.submissionsCount || 0,
      bg: "bg-purple-50",
      borderColor: "border-purple-500",
      icon: <FileText size={28} className="text-purple-500" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Created Tasks",
      value: cards?.createdTask?.length || 0,
      bg: "bg-orange-50",
      borderColor: "border-orange-500",
      icon: <FileText size={28} className="text-orange-500" />,

      roles: ["admin", "manager"],
    },
  ];




  return (
    <>
      <div className=''>



        <div className="flex items-center justify-between gap-4 py-6 px-4 border-b bg-gray-50">

          {/* ===== Left Section ===== */}
          <div className="flex items-center gap-4">

            {/* Avatar */}
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-lg shadow">
              <img
                className="w-12 h-12 rounded-full"
                src={userInfo?.imageKitImage}
                alt="User profile"
              />
            </div>

            {/* Text */}
            <div>
              <h1 className="text-xl lg:text-3xl font-bold text-black">
                Welcome back,{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {userInfo?.name}
                </span>
              </h1>

              <p className="text-gray-500 text-sm mt-1">
                Here's what's happening with your business today
              </p>
            </div>
          </div>

          {/* ===== Right Section ===== */}
          <div className="flex items-center gap-4">





            {/* Role Badge */}
            <div className="px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold tracking-wide shadow">
              {userInfo?.role?.toUpperCase()}
            </div>

          </div>
        </div>



        <hr className="border-t border-gray-700" />
        {/* cards stats */}

        <div>
          {cardsLoading ? (
            // 🔹 Shimmer effect while loading
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 mt-6">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 mt-6">
              {stats
                .filter((card) => card.roles.includes(role))
                .map((card, index) => (
                  <div
                    key={index}
                    className={`
          rounded-2xl bg-white p-6 shadow-lg border border-gray-100
          border-l-4 ${card.borderColor}
        `}
                  >
                    <div className="flex items-center justify-between">

                      {/* LEFT CONTENT */}
                      <div>
                        <p className="text-gray-500 text-sm font-medium mb-2">
                          {card.title}
                        </p>

                        <h2 className="text-4xl font-bold text-gray-900">
                          {card.value}
                        </h2>
                      </div>

                      {/* RIGHT ICON */}
                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center ${card.bg}`}
                      >
                        {card.icon}
                      </div>

                    </div>
                  </div>
                ))}
            </div>



          )}
        </div>




        {/* ----------------performance matrices */}
        <div className="mt-10 text-white w-full rounded-md bg-white border-1">

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between py-3">

            {/* LEFT: TITLE */}
            <h2 className="text-lg lg:text-xl font-bold text-gray-800 px-4">
              Overall Performance
            </h2>

            {/* RIGHT: RANGE SELECTOR */}
            <div className="flex justify-end">
              <PerformanRangeSelector
                name="performance"
                onRangeChange={PerformanceRange_Change}
              />
            </div>

          </div>

          <hr className="border-1" />
          <PerformanceChart performance={performance} loading={loading} />

        </div>

        {/* ------------------------submission---------------------------- */}
        {/* for submissions  */}
        <div className='mt-10  bg-white shadow-md  rounded-sm border-1 '>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between py-3">

            {/* LEFT: TITLE */}
            <h2 className="text-lg lg:text-xl font-bold text-gray-800 px-4">
              Submissions
            </h2>

            {/* RIGHT: RANGE SELECTOR */}
            <div className="flex justify-end">
          <PerformanRangeSelector name="submission" onRangeChange={SubmissionRange_Change} />
            </div>



          </div>






          <div className='w-full flex items-center justify-center   shadow-md shadow-gray-400 rounded-sm p-3'>
            <SubmissionDoughnut submissions={submission} submissionLoading={submissionLoading} />
          </div>
        </div>

        <div className='w-full flex  items-center justify-center gap-16  mt-10'>

          <div className='w-full shadow-md shadow-gray-400    rounded-md  bg-white' >
            <h2 className="text-xl  text-center font-bold text-gray-800 mb-6 mt-6">Submission Funnel</h2>
            <hr className="border-1" />
            <div className='p-6'>
              <SubmissionsDetails submissions={submission} submissionLoading={submissionLoading} />
            </div>

            <div>

            </div>
          </div>


        </div>
      </div>






      {/* for calender  */}
      <div className=" w-full mt-10">

        <CalendarToday />
      </div>




      <div className='w-full mt-10'>
        {/* Task Snapshot */}
        {role === "admin" ? (
          <div className="w-full  ">
            {cards?.createdTask ? (
              <WeeklyTaskSnapshot tasks={cards.createdTask} />
            ) : (
              <p className="text-center text-gray-500 mt-4">
                Loading tasks...
              </p>
            )}
          </div>
        ) : (
          <div className="w-full ">
            {cards?.allottedTask ? (
              <AllotedTaskSnapshot tasks={cards.allottedTask} />
            ) : (
              <p className="text-center text-gray-500 mt-4">
                Loading tasks...
              </p>
            )}
          </div>
        )}
      </div>


    </>
  )
}

export default Primarydashboard
