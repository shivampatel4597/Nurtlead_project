import React, { useState } from 'react';
import { format, isToday, isYesterday, isSameMonth } from 'date-fns';
import { EllipsisVertical, CalendarDays, Star, ChevronDown, ChevronRight, SquarePen, Trash2 } from 'lucide-react';
import { deleteTask } from '../redux/features/taskSlice';
import { useDispatch } from 'react-redux';
import Edit_task from './Edit_task';
import { toast } from 'react-toastify';
import { isBefore } from 'date-fns';

const groupTask = (tasks) => {
  const today = new Date();

  const category = {
    today: [],
    yesterday: [],
    other: {}
  };

  const sortedTask = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  sortedTask.forEach((task) => {
    const taskDate = new Date(task.createdAt);
    if (!taskDate || isNaN(taskDate)) return; // skip invalid dates

    if (isToday(taskDate)) {
      category.today.push(task);
    } else if (isYesterday(taskDate)) {
      category.yesterday.push(task);
    } else {
      const dateLabel = format(taskDate, 'dd MMMM yyyy');
      // ✅ initialize the array if not exists
      if (!category.other[dateLabel]) {
        category.other[dateLabel] = [];
      }
      category.other[dateLabel].push(task);
    }
  });

  return category;
};

const TaskCard = ({ task, setShowEditSidebar, showEditSidebar, setTaskId, task_deletion, user_info }) => {


  const getDivPriorityClass = (priority) => {
    // console.log(priority)
    switch (priority) {

      case 'inprogress':
        return 'border-l-yellow-600 border-yellow-600';
      case 'completed':
        return 'border-l-green-600 border-green-600';

    }
  };

  const getTaskStatusClass = (status) => {

    switch (status) {

      case 'pending':
        return 'bg-pink-400 text-white border-b-2 border-b-pink-700';
      case 'inprogress':
        return 'bg-yellow-400 text-white border-b-2 border-b-yellow-700';
      case 'completed':
        return 'bg-green-400 text-white border-b-2 border-b-green-700';

    }
  };

  const getTaskPriorityClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500 text-white border-b-2 border-b-red-700';

      case 'medium':
        return 'bg-orange-400 text-white border-b-2 border-b-orange-600';

      case 'low':
        return 'bg-blue-400 text-white border-b-2 border-b-blue-700';

      default:
        return 'bg-gray-300 text-black border-b-2 border-b-gray-500';
    }
  };

  // console.log(task)
  return (
    <div className={`w-full ${getDivPriorityClass(task.status.toLowerCase())} px-[2vw] py-[1vw] rounded-md  my-2 border-1  border-l-4 border-yellow-400`}>
      <div className=" flex flex-col sm:flex-row items-center  gap-3  justify-between px-4 ">
        <div className=" flex items-center gap-6">
          <button className="cursor-pointer">
            {/* <Star size={20} className="fill-white text-black" /> */}
          </button>
          <p className="font-semibold text-base">{task.title}</p>


        </div>
        <div className="flex  items-center gap-2">
          <p className="px-2 bg-blue-400 text-white border-b-2 border-b-blue-700 rounded-md font-md ">{task.category.toLowerCase()}</p>
          <p className={`px-2 ${getTaskPriorityClass(task.priority.toLowerCase())} rounded-md  font-md `}>{task.priority.toLowerCase()}</p>

          {isBefore(new Date(task.dueDate), new Date()) && task.status.toLowerCase() !== "completed" ? <p className="bg-red-100 text-red-400 border-b-2 border-b-red-700 rounded-md px-2  font-md ">overdue</p>
            :
            <p className={`px-2 ${getTaskStatusClass(task.status.toLowerCase())} rounded-md  font-md `}>{task.status.toLowerCase()}</p>
          }

        </div>
        <div className=" flex items-center gap-5">
          <p className="text-gray-500 text-sm flex items-center gap-1 font-semibold">
            <span className='px-2 text-red-500'>Due date</span>
            <CalendarDays size={16} />
            {format(new Date(task.dueDate), 'dd/MM/yyyy')}
          </p>

        </div>

        {/* for edit and delete task */}

        {task.assignedBy === user_info.id && (
          <div className='flex items-center'>
            <button onClick={() => task_deletion(task.id)} className="flex items-center px-4 py-2  cursor-pointer">
              <Trash2 size={18} className="text-red-500" />
            </button>

            <button
              onClick={() => {
                setShowEditSidebar(!showEditSidebar)
                setTaskId(task.id)


              }}
              className="flex items-center px-4 py-2  cursor-pointer"
            >
              <SquarePen size={18} className="text-blue-500" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};




const Task_date_categrzn = ({ ALL_task, setShowEditSidebar, showEditSidebar, user_info }) => {

  const dispatch = useDispatch()
  const [hide, setHide] = useState({ today: false, yesterday: false, other: {} });
  const [taskId, setTaskId] = useState(null)
  const data = groupTask(ALL_task || []);

  const task_deletion = async (id, showMenu, setShowMenu) => {
    const result = await dispatch(deleteTask({ id }))
    setShowMenu(!showMenu)
    if (deleteTask.fulfilled.match(result)) {
      toast.success(result.payload.message);
    } else {
      toast.error(result.payload?.message || 'Something went wrong');
    }
  }

  return (
    <div className="w-full px-4 overflow-y-auto">
      {/* edit side bar */}
      {/* <h1>hello</h1> */}
      <Edit_task showEditSidebar={showEditSidebar} setShowEditSidebar={setShowEditSidebar} taskId={taskId} />
      {/* Today */}
      {data.today.length > 0 && (
        <div>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-black mt-6 mb-2">Today</h1>
            <button
              className="cursor-pointer"
              onClick={() => setHide((prev) => ({ ...prev, today: !prev.today }))}
            >
              {hide.today ? (
                <ChevronRight className="text-black font-bold" />
              ) : (
                <ChevronDown className="text-black font-bold" />
              )}
            </button>
          </div>
          <div className={`${hide.today ? 'hidden' : 'block'}`}>
            {data.today.map((task, idx) => (
              <TaskCard
                user_info={user_info}
                task={task}
                key={`today-${idx}`}
                setShowEditSidebar={setShowEditSidebar}
                showEditSidebar={showEditSidebar}
                setTaskId={setTaskId} task_deletion={task_deletion}
              />
            ))}
          </div>
        </div>
      )}

      {/* Yesterday */}
      {data.yesterday.length > 0 && (
        <div>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-black mt-6 mb-2">Yesterday</h1>
            <button
              className="cursor-pointer"
              onClick={() => setHide((prev) => ({ ...prev, yesterday: !prev.yesterday }))}
            >
              {hide.yesterday ? (
                <ChevronRight className="text-black font-bold" />
              ) : (
                <ChevronDown className="text-black font-bold" />
              )}
            </button>
          </div>
          <div className={`${hide.yesterday ? 'hidden' : 'block'}`}>
            {data.yesterday.map((task, idx) => (
              <TaskCard
                user_info={user_info}
                task={task}
                key={`yesterday-${idx}`}
                setShowEditSidebar={setShowEditSidebar}
                showEditSidebar={showEditSidebar}
                setTaskId={setTaskId}
                task_deletion={task_deletion}
              />
            ))}
          </div>
        </div>
      )}

      {/* Other Days */}
      {Object.keys(data.other).map((date, index) => (
        <div key={`other-${index}`}>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-black mt-6 mb-2">{date}</h1>
            <button
              className="cursor-pointer"
              onClick={() =>
                setHide((prev) => ({
                  ...prev,
                  other: { ...prev.other, [date]: !prev.other[date] }
                }))
              }
            >
              {hide.other[date] ? (
                <ChevronRight className="text-black  font-bold" />
              ) : (
                <ChevronDown className="text-black  font-bold" />
              )}
            </button>
          </div>
          <div className={`${hide.other[date] ? 'hidden' : 'block'}`}>
            {data.other[date].map((task, idx) => (
              <TaskCard
                user_info={user_info}
                task={task}
                key={`other-${date}-${idx}`}
                setShowEditSidebar={setShowEditSidebar}
                showEditSidebar={showEditSidebar}
                setTaskId={setTaskId}
                task_deletion={task_deletion}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Task_date_categrzn;
