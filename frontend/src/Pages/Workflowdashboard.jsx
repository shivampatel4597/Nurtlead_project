import React from 'react'

// import Submission_pie from '../components/Admin_charts/submissions/Submission_pie'
import Submission_bar from '../components/Admin_charts/submissions/Submission_bar'
import PerformanRangeSelector from '../components/PerformanRangeSelector'

import PerformanceChart from '../components/PerformanceChart'
// import { chartFiltered_data } from '../../utils/chartFiltered_data'/
import { useState, useEffect } from 'react'
import { subDays, format } from 'date-fns'
import { SubmissionsDetails } from '../components/SubmissionsDetails'
import CalendarToday from '../components/CalendarToday'
import WeeklyTaskSnapshot from '../components/WeeklyTaskSnapshot'
import AllotedTaskSnapshot from '../components/AllotedTaskSnapshot'
import { useDispatch, useSelector } from 'react-redux'
import { admin_dashboard_cards, admin_dashboard_performance } from '../redux/features/Admin_das_slice'
import { admin_dashboard_submissions } from '../redux/features/Admin_das_slice'
import { Send, Users, FileText } from 'lucide-react'
import { isBefore } from 'date-fns';



const Workflowdashboard = () => {

  const userInfo = useSelector((state) => state.auth.user);
  const role = userInfo?.role.toLowerCase();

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
      title: "Workflow Leads",
      value: cards?.leadsCount || 0,
      bg: "bg-[#5492F7]",
      borderColor: "border-blue-500",
      icon: <Send size={30} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Workflow Customers",
      value: cards?.customersCount || 0,
      bg: "bg-green-500",
      borderColor: "border-green-500",
      icon: <Users size={30} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Workflow Submissions",
      value: cards?.submissionsCount || 0,
      bg: "bg-purple-500",
      borderColor: "border-purple-700",
      icon: <FileText size={30} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
 

  ];


  return (
    <>
      <div className=''>
   <h1 className="text-2xl lg:text-4xl inline font-['Playfair_Display'] text-black mb-3">
           Workflow Dashboard
          </h1>

        {/* cards stats */}

        <div>
          {cardsLoading ? (
            // 🔹 Shimmer effect while loading
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3   gap-6 py-6 mt-6">
              {[...Array(3)].map((_, index) => (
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
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
  {stats
    .filter((card) => card.roles.includes(role))
    .map((card, index) => (
      <div
        key={index}
        className={`
          bg-white rounded-2xl p-6
          border-l-2 ${card.borderColor}
          shadow-sm
        `}
      >
        <div className="flex items-start justify-between">

          {/* LEFT */}
          <div>
            <p className="text-gray-600 text-sm font-medium">
              {card.title}
            </p>

            <p className="mt-2 text-4xl font-bold text-gray-900">
              {card.value}
            </p>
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
                    Workflow Performance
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
        <div className='mt-10 bg-white shadow-md  rounded-sm border-1 '>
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


          <div className='w-full flex flex-col  items-center justify-between gap-16 p-6'>

            <div className='w-full   bg-white' >
            
              <h2 className="text-xl  text-center font-bold text-gray-800 mb-6">Submission Funnel</h2>
              <SubmissionsDetails submissions={submission} submissionLoading={submissionLoading} />
              <div>

              </div>
            </div>

            <div className='w-full  shadow-md shadow-gray-400 rounded-sm'>
              <Submission_bar submissions={submission} submissionLoading={submissionLoading} />
            </div>
          </div>
        </div>


    
      </div>


    </>
  )
}

export default Workflowdashboard
