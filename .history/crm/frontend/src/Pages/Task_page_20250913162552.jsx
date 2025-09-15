import React, { useEffect, useMemo } from 'react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Plus , Search, EllipsisVertical, CalendarDays, Star } from 'lucide-react'
import { getTask } from '../redux/features/taskSlice'
import Task_date_categrzn from '../components/Task_date_categrzn'
import Add_task from '../components/Add_task'
import Edit_task from '../components/Edit_task'
const Task_page = () => {
      const [showRightSidebar, setShowRightSidebar] = useState(false);
      const [showEditSidebar, setShowEditSidebar] = useState(false)

    const navigate = useNavigate()
 const dispatch = useDispatch()
   const user_info = useSelector((state) => state.auth.user); // ✅ Current user info
   const ALL_task = useSelector(state => state.task.task)
   const[search, setSearch] = useState("")
   const[debouncedsearch, setDebouncedSearch] = useState(search)

useEffect(()=>{

 dispatch(getTask())

 
},[dispatch ])


useEffect(()=>{
  const timeout= setTimeout(()=>{
    setDebouncedSearch(search)
  },300)

  return clearTimeout(timeout)
},[search])

  return (
   <>

  
   <div className='flex flex-col min-h-screen  '>
   <Add_task showRightSidebar={showRightSidebar} setShowRightSidebar={setShowRightSidebar}/>


    <div className='py-4'>
        <h1 className='font-bold text-xl text-black'>Tasks</h1>
    </div>
      <div className="flex-1 flex flex-col  bg-white  border-1 border-gray-700 rounded-md">
         <div className="p-[2vw]  flex  items-center justify-between ">
            <div className='flex items-center  gap-2 px-4 py-2 border-2 border-gray-600 rounded-md  bg-white '>
                <Search size={17} style={{color:"black"}}/>
                <input className='w-40 sm:w-64  text-black focus: outline-none ' placeholder='Search Task' type='text'/>
            </div>
            <button className="flex items-center gap-2 text-md  sm:px-4  py-2  rounded-md sm:bg-red-600 cursor-pointer text-white hover:bg-red-700" onClick={()=> setShowRightSidebar(true)} ><Plus size={16}/> <span>Add Task</span></button>
          </div>
               <hr className='text-black mt-4'/>

{/* date section start here */}
             
             <div className='overflow-y-auto'>
<Task_date_categrzn ALL_task ={ALL_task} showEditSidebar={showEditSidebar} setShowEditSidebar={setShowEditSidebar} user_info={user_info}/>
             </div>
      
        
    
        </div>
    

   </div>
   
   </>
  )
}

export default Task_page