import React, { useEffect } from 'react'
import { Moon, Sun , Grid2x2Plus,Bell } from 'lucide-react';
import { useSelector, useDispatch  } from 'react-redux';
import Bell_notification from './Bell_notification';
import Calendar_notification from './Calendar_notification';
import { fetchAllotedTask } from '../redux/features/taskSlice';
import { getCalendarEvents } from '../redux/features/CalendarSlice';

const Dashboard_header = () => {
const user_info = useSelector((state)=> state.auth.user)
const dispatch = useDispatch()
const allocatedTask = useSelector((state)=>state.task.allotedTask)
const calendarEvents = useSelector(state => state.calendar.calenderEvents)

    useEffect(()=>{
dispatch(fetchAllotedTask())
dispatch(getCalendarEvents())
    }, [dispatch])
  return (
   <>
   <div className='w-full flex items-center justify-between mb-2 '>
    {/* left sec */}
<div className='w-1/2 p-2 '>
<input type='text' className='w-2/3 bg-gray-200 border-1 border-white py-2 px-3 rounded-md' placeholder='Search'/>
</div>

{/* right sec */}
<div className='flex items-center gap-4'>
    {/* dark-light mode */}
    <div className='flex  items-center border-1 bordere-gray-300 gap-4 p-2 rounded-md cursor-pointer bg-white'>
<Moon size={28} className='p-1 bg-black text-white rounded-md'/>  <Sun className='text-yellow-500'/>
    </div>
    {/* notification */}

{user_info.role !== "superadmin" && (<Bell_notification allocatedTask={allocatedTask} />)}
   {user_info.role !== "superadmin" && (<Calendar_notification calendarEvents={calendarEvents}/>)}
    <Grid2x2Plus size={40} className='p-2 bg-gray-100 text-gray-600 rounded-md cursor-pointer'/>
     
    {user_info?.image &&  <div>
        <img className='w-10 h-10 rounded-md' src={user_info?.image}/>
    </div>}
   
</div>
  

</div>
  
   </>
  )
}

export default Dashboard_header