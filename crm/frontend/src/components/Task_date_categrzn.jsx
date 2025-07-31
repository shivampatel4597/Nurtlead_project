import { useState } from 'react';
import { format, isToday, isYesterday, isSameMonth } from 'date-fns';
import { EllipsisVertical, CalendarDays, Star, ChevronDown, ChevronRight, SquarePen, Trash2 } from 'lucide-react';
import React from 'react';
import Edit_task from './Edit_task';

const groupTask = (tasks) => {
  const today = new Date();
  const category = {
    today: [],
    yesterday: [],
    other: {}
  };

  tasks.forEach((task) => {
    const taskDate = new Date(task.createdAt);

    if (isToday(taskDate)) {
      category.today.push(task);
    } else if (isYesterday(taskDate)) {
      category.yesterday.push(task);
    } else if (isSameMonth(taskDate, today)) {
      const dateLabel = format(taskDate, 'd MMMM yyyy');
      if (!category.other[dateLabel]) {
        category.other[dateLabel] = [];
      }
      category.other[dateLabel].push(task);
    }
  });

  return category;
};

const TaskCard = ({ task, setShowEditSidebar , showEditSidebar, setTaskId}) => {
  const [showMenu, setShowMenu] = useState(false);
 console.log(task.title)
  return (
    <div className="w-full bg-[#28283E] px-[2vw] py-[1vw] rounded-sm my-2">
      <div className="flex justify-between px-4">
        <div className="flex items-center gap-6">
          <button className="cursor-pointer">
            <Star size={20} className="fill-white text-white" />
          </button>
          <p className="font-bold text-white">{task.title}</p>
          <div className="flex items-center gap-2">
            <p className="px-2 bg-purple-600 rounded-md font-md text-white">{task.category}</p>
            <p className="px-2 bg-blue-600 rounded-md font-md text-white">{task.status}</p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <p className="text-white flex items-center gap-1 font-bold">
            <CalendarDays size={16} />
            {format(new Date(task.createdAt), 'dd/MM/yyyy')}
          </p>
          <div className="relative inline-block text-left">
            <button onClick={() =>{
        
             setShowMenu(!showMenu); 
                    
                
              
              
              }} className="bg-gray-500 rounded-md p-2 cursor-pointer">
              <EllipsisVertical size={20} className="text-white" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-[#1E1E2D] rounded-md shadow-lg border border-gray-600 z-10">
                <div className="flex flex-col items-start">
                  <button
                    onClick={() => 
                      {setShowEditSidebar(!showEditSidebar)
                        setTaskId(task._id)
                   setShowMenu(!showMenu)
                  
                       } }
                    className="flex items-center gap-3 w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-700 border-b border-gray-600"
                  >
                    <SquarePen size={18} className="text-blue-500" /> Edit
                  </button>
                  <button className="flex items-center gap-3 w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-700">
                    <Trash2 size={18} className="text-red-500" /> Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Task_date_categrzn = ({ ALL_task, setShowEditSidebar, showEditSidebar }) => {
  const [hide, setHide] = useState({ today: false, yesterday: false, other: {} });
  const [taskId, setTaskId] = useState(null)
  const data = groupTask(ALL_task || []);

  return (
    <div className="w-full px-4">
      {/* edit side bar */}
     <Edit_task showEditSidebar={showEditSidebar} setShowEditSidebar={setShowEditSidebar} taskId={taskId}/>
      {/* Today */}
      {data.today.length > 0 && (
        <div>
          <div className="flex items-center justify-between">
            <h1 className="text-xl text-white font-bold mt-6 mb-2">Today</h1>
            <button
              className="cursor-pointer"
              onClick={() => setHide((prev) => ({ ...prev, today: !prev.today }))}
            >
              {hide.today ? (
                <ChevronRight className="text-white font-bold" />
              ) : (
                <ChevronDown className="text-white font-bold" />
              )}
            </button>
          </div>
          <div className={`${hide.today ? 'hidden' : 'block'}`}>
            {data.today.map((task, idx) => (
              <TaskCard
                task={task}
                key={`today-${idx}`}
                setShowEditSidebar={setShowEditSidebar}
                  showEditSidebar={showEditSidebar}
                setTaskId={setTaskId}
              />
            ))}
          </div>
        </div>
      )}

      {/* Yesterday */}
      {data.yesterday.length > 0 && (
        <div>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-white mt-6 mb-2">Yesterday</h1>
            <button
              className="cursor-pointer"
              onClick={() => setHide((prev) => ({ ...prev, yesterday: !prev.yesterday }))}
            >
              {hide.yesterday ? (
                <ChevronRight className="text-white font-bold" />
              ) : (
                <ChevronDown className="text-white font-bold" />
              )}
            </button>
          </div>
          <div className={`${hide.yesterday ? 'hidden' : 'block'}`}>
            {data.yesterday.map((task, idx) => (
              <TaskCard
                task={task}
                key={`yesterday-${idx}`}
                setShowEditSidebar={setShowEditSidebar}
                  showEditSidebar={showEditSidebar}
                 setTaskId={setTaskId}
              />
            ))}
          </div>
        </div>
      )}

      {/* Other Days */}
      {Object.keys(data.other).map((date, index) => (
        <div key={`other-${index}`}>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-extrabold text-white mt-6 mb-2">{date}</h1>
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
                <ChevronRight className="text-white font-bold" />
              ) : (
                <ChevronDown className="text-white font-bold" />
              )}
            </button>
          </div>
          <div className={`${hide.other[date] ? 'hidden' : 'block'}`}>
            {data.other[date].map((task, idx) => (
              <TaskCard
                task={task}
                key={`other-${date}-${idx}`}
                setShowEditSidebar={setShowEditSidebar}
                  showEditSidebar={showEditSidebar}
                 setTaskId={setTaskId}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Task_date_categrzn;
