import React, { useEffect, useState } from 'react'
import { Moon, Sun, Grid2x2Plus, Bell, Menu, AlignRight, RefreshCcwIcon } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import Bell_notification from './Bell_notification';
import Calendar_notification from './Calendar_notification';
import { fetchAllottedTask } from '../redux/features/taskSlice';
import { getCalendarEvents } from '../redux/features/CalendarSlice';
import {  FetchUnreadTicket } from '../redux/features/ticketSlice';
import Profile_settings from './Profile_settings';
import { useNavigate } from 'react-router-dom';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const Dashboard_header = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate()
  const user_info = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const allocatedTask = useSelector((state) => state.task.allotedTask)
 
   const UnreadTickets = useSelector((state) => state.ticket.unreadTickets);
  // console.log("tickets",UnreadTickets)
  const calendarEvents = useSelector(state => state.calendar.calenderEvents)

    const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    dispatch(fetchAllottedTask())
    dispatch(getCalendarEvents())
    if(user_info.role === "SUPERADMIN"){
      // console.log("superadmin ticket")
    dispatch(FetchUnreadTicket())
    }

  }, [dispatch])

  const handleRefresh = () => {
setSpinning(true)
setTimeout(()=>{
  navigate(0)
},600)  }


  return (
    <>
      <div className=' flex items-center justify-between py-1 px-2 mb-2 border-b border-1  bg-white sticky top-0  z-10'>
        {/* left sec */}
        <div className=' p-2 flex items-center gap-2'>

          <SidebarTrigger className="-ml-1 cursor-pointer  t" />

        </div>

        {/* right sec */}
        <div className='flex items-center gap-2 '>
          {/* dark-light mode */}


          <div onClick={handleRefresh} className='lg:block hidden bg-gray-200  hover:bg-[gray]/30   p-2 rounded-md cursor-pointer  text-white'><RefreshCcwIcon size={20} className={spinning ? "animate-spin" : ""} color='black' />
          </div>



          <div className='lg:block hidden bg-[#32A396] hover:bg-[#32A396]/70   p-2 rounded-md cursor-pointer  text-white'><Moon size={20} />
          </div>


          {/* notification */}

          <Bell_notification allocatedTask={allocatedTask} ticket={UnreadTickets} />
   {/* {user_info.role !== "superadmin" && (<Calendar_notification calendarEvents={calendarEvents}/>)}  */}
     
          <Calendar_notification calendarEvents={calendarEvents} />

          {/* <div className='lg:block hidden bg-yellow-400 text-white hover:bg-yellow-400/80 p-2 rounded-md cursor-pointer'><Grid2x2Plus  size={20} /> </div> */}


          <Profile_settings user_info={user_info} />







        </div>


      </div>

    </>
  )
}

export default Dashboard_header