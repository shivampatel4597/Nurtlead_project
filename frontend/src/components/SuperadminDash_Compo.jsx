import React from 'react'
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus, Send } from 'lucide-react';
import { superadmin_dashboard_cards, All_Companies } from '../redux/features/superadmin_slice';
import { UserCheck, Users, Tickets, Building2 } from 'lucide-react';
import RecentCompanies from './Superadmin/RecentCompanies';
import CompanyStatus from './Superadmin/CompanyStatus';
import SubscriptionPlanDistribution from './Superadmin/SubscriptionPlanDistribution';


const SuperadminDash_Compo = ({userInfo}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cards, loading } = useSelector((state) => state.superadminDashboard)
    const {companies}  = useSelector((state)=> state.superadminDashboard)
  



  // fetchcards
  useEffect(() => {
    dispatch(superadmin_dashboard_cards())
  }, [])

    useEffect(() => {
      dispatch(All_Companies())
    }, [])

  const superAdminStats = [
    {
      title: "Registered Companies",
      value: cards?.totalCompanies || 0,
      bg: "bg-blue-400",
      borderColor: "border-blue-500",
      icon: <Building2 size={68} color="white" />,
    },
    {
      title: "Active Companies",
      value: cards?.totalActive_companies || 0,
      bg: "bg-green-500",
      borderColor: "border-green-500",
      icon: <Users size={68} color="white" />,
    },
    {
      title: "Total Leads",
      value: cards?.totalLeads || 0,
      bg: "bg-purple-500",
      borderColor: "border-purple-700",
      icon: <UserCheck size={68} color="white" />,
    },
    {
      title: "Support Tickets",
      value: cards?.totalTickets || 0,
      totalResolvedTickets: cards?.resolvedTickets,
      openTickets: cards?.openTickets,
      bg: "bg-yellow-500",
      borderColor: "border-yellow-500",
      icon: <Tickets size={68} color="white" />,
    },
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

        <div className="flex items-center justify-center gap-3 mb-5">
    

      {/* Send Announcement Button */}
      <button  onClick={()=> navigate('/announcements')} className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-200 transition">
        <Send className="w-5 h-5 text-gray-700" />
        <span className="text-gray-800 font-medium text-base">Announcement</span>
      </button>

      {/* Add Company Button */}
      <button onClick={()=>navigate('/registered_companies')} className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition">
        <Plus className="w-5 h-5" />
        <span>Add Company</span>
      </button>


    </div>

      <hr className="border-t border-gray-700" />
 

{/* ----------------superadmin dashboard cards */}
        {
          loading ? (<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 mt-6">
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
          </div>) : (
            <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 mt-6">
              {superAdminStats.map((card, index) =>

              (

                <div
                  key={index}
                  className={`group rounded-2xl p-4 flex items-center  justify-center 
     
      transition-all duration-300 ease-in-out transform hover:scale-105 border-l-6 ${card.borderColor} shadow-md shadow-gray-400`}
                >

                  <div className='flex flex-col items-start gap-4  w-full h-full text-black '>
                    {/* Text Section */}
                    <div className="flex items-center justify-between   gap-20 w-full ">
                      {/* Icon Section */}
                      <div className={`w-12 h-12 flex items-center justify-center rounded-md p-2 
      backdrop-blur-md ${card.bg} text-white text-2xl shadow-md
      group-hover:scale-110 transition-transform duration-300`}>
                        {card.icon}
                      </div>
                      {/* <p className={`text-sm font-bold text-white   px-2 py-1 rounded-full  ${card.bg}`}>+12%</p> */}
                    </div>
                    <div className='w-full flex items-start justify-between '>
                      <div>
                        <h4 className="text-black text-md font-semibold tracking-wide">
                          {card.title}
                        </h4>
                        <div className='flex items-center gap-8'>
                          <p className="text-4xl font-bold text-black">{card.value}</p>

                          <div className='flex flex-col'>
     {/* {card.totalResolvedTickets} */}
                          <div>
                            {card.totalResolvedTickets !== undefined && (<span className='text-md text-blue-500 '> <span className='font-bold'>{card.totalResolvedTickets} </span>Reoslved Ticket</span>)}
                          </div>
                           <div>
                            {card.openTickets !== undefined && (<span className='text-md text-pink-500'> <span className='font-bold'>{card.openTickets} </span>  Open Ticket</span>)}
                          </div>

                            </div>
                     

                        </div>

                      </div>

                      <div className='flex flex-col items-start border border-white/30 gap-3 p-2 rounded'>
                        {card.details && (
                          <table className="text-white text-sm border border-white/30 border-collapse w-full">
                            <tbody>
                              {card.details.highPriority !== undefined && (
                                <tr className="border border-black">
                                  <td className="border border-black px-2 py-1 bg-red-500">
                                    <span className='bg-red-500 text-white px-1 py-[0.5] font-semibold rounded-sm'>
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
                                    <span className='bg-red-500 text-white px-1 py-[0.5] font-semibold rounded-sm'>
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
          )
        }

        {/* ----------Recent companies and Company Status */}
                <div className=" grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
            <RecentCompanies companies={companies}/>
            <CompanyStatus companies={companies}/>
          </div>

          {/* subscription plan distribution */}
          <SubscriptionPlanDistribution/>


      </div>


    </>
  )
}

export default SuperadminDash_Compo