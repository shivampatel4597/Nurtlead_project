import React, { useEffect } from 'react'
import { Moon, Sun , Grid2x2Plus,Bell, Menu, AlignRight  } from 'lucide-react';
import { useSelector, useDispatch  } from 'react-redux';
import Bell_notification from './Bell_notification';
import Calendar_notification from './Calendar_notification';
import { fetchAssignedTask } from '../redux/features/taskSlice';
import { getCalendarEvents } from '../redux/features/CalendarSlice';
import Profile_settings from './Profile_settings';


const Dashboard_header = ({isOpen, setIsOpen}) => {
const user_info = useSelector((state)=> state.auth.user)
const dispatch = useDispatch()
const allocatedTask = useSelector((state)=>state.task.allotedTask)
// console.log(allocatedTask)
const calendarEvents = useSelector(state => state.calendar.calenderEvents)

    useEffect(()=>{
dispatch(fetchAssignedTask())
dispatch(getCalendarEvents())
    }, [dispatch])
  return (
   <>
   <div className=' flex items-center justify-between py-1 px-2 mb-2 border-b border-1  bg-white sticky top-0  z-10'>
    {/* left sec */}
<div className=' p-2 flex items-center gap-2'>
  <button onClick={()=>setIsOpen(!isOpen)}>

{/* for mobile  */}
  <AlignRight  size={20} className='lg:hidden text-gray-400  '/> 
  </button>
<input type='text' className='hidden lg:block w-28 lg:w-64 bg-white text-gray-890 border-2   focus:border-purple-200 focus:border-2 py-1 px-3 rounded-md outline-none' placeholder='Search...'/>
</div>

{/* right sec */}
<div className='flex items-center gap-2 '>
    {/* dark-light mode */}

<div className='lg:block hidden bg-[#32A396] hover:bg-[#32A396]/70   p-2 rounded-md cursor-pointer  text-white'><Moon size={20}/> 
  </div>


    {/* notification */}

{/* {user_info.role !== "superadmin" && (<Bell_notification allocatedTask={allocatedTask} />)}
   {user_info.role !== "superadmin" && (<Calendar_notification calendarEvents={calendarEvents}/>)} */}
   <Bell_notification allocatedTask={allocatedTask} />
   <Calendar_notification calendarEvents={calendarEvents}/> 

    {/* <div className='lg:block hidden bg-yellow-400 text-white hover:bg-yellow-400/80 p-2 rounded-md cursor-pointer'><Grid2x2Plus  size={20} /> </div> */}
     
   
  <Profile_settings user_info= {user_info}/>

   
        
     
 
 
   
</div>
  

</div>
  
   </>
  )
}

export default Dashboard_header