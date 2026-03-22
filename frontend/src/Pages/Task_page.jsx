import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Plus, Search } from "lucide-react";
import { getTask } from "../redux/features/taskSlice";
import Task_date_categrzn from "../components/Task_date_categrzn";
import Add_task from "../components/Add_task";
import Edit_task from "../components/Edit_task";

// ✅ Shimmer component
const ShimmerTaskCard = () => (
  <div className="w-full bg-gray-100 px-[2vw] py-[1vw] rounded-md my-2 border-l-4 border-gray-300 animate-pulse">
    <div className="flex flex-col sm:flex-row items-center gap-3 justify-between px-4">
      <div className="flex items-center gap-6">
        <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
        <div className="h-4 bg-gray-300 rounded w-32"></div>
      </div>

      <div className="flex items-center gap-2">
        <div className="h-5 w-20 bg-gray-300 rounded-md"></div>
        <div className="h-5 w-16 bg-gray-300 rounded-md"></div>
        <div className="h-5 w-16 bg-gray-300 rounded-md"></div>
      </div>

      <div className="flex items-center gap-2">
        <div className="h-4 w-6 bg-gray-300 rounded"></div>
        <div className="h-4 w-24 bg-gray-300 rounded"></div>
      </div>

      <div className="flex items-center">
        <div className="w-5 h-5 bg-gray-300 rounded mx-2"></div>
        <div className="w-5 h-5 bg-gray-300 rounded mx-2"></div>
      </div>
    </div>
  </div>
);

const Task_page = () => {
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [showEditSidebar, setShowEditSidebar] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [taskId, setTaskId] = useState(null)
  const dispatch = useDispatch();
  const user_info = useSelector((state) => state.auth.user);
  const ALL_task = useSelector((state) => state.task.task || []);
  const TaskLoading = useSelector((state) => state.task.loading);

  // ✅ Fetch tasks
  useEffect(() => {
    dispatch(getTask());
  }, [dispatch]);

  // ✅ Debounced search
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timeout);
  }, [search]);

  // ✅ Filter tasks by search
  const filteredTasks = ALL_task.filter((task) =>
    task.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <>
      <div className="flex flex-col min-h-screen"> 
        <Edit_task showEditSidebar={showEditSidebar} 
        setShowEditSidebar={setShowEditSidebar} 
        taskId={taskId} />


        <Add_task
          showRightSidebar={showRightSidebar}
          setShowRightSidebar={setShowRightSidebar}
        />
{/* edit task */}

        <div className="py-4">
          <h1 className="font-bold text-xl text-black">Tasks</h1>
        </div>

        <div className="flex-1 flex flex-col bg-white border border-gray-200 rounded-md shadow-sm">
          {/* Header section */}
          <div className="p-[2vw] flex items-center justify-between">
            <div className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 rounded-md bg-white">
              <Search size={17} className="text-gray-600" />
              <input
                className="w-40 sm:w-64 text-black focus:outline-none"
                placeholder="Search Task"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button
              className="flex items-center gap-2 text-md sm:px-4 py-2 rounded-md bg-red-600 cursor-pointer text-white hover:bg-red-700"
              onClick={() => setShowRightSidebar(true)}
            >
              <Plus size={16} /> <span>Add Task</span>
            </button>
          </div>

          <hr className="text-black mt-2" />

          {/* Task content */}
          <div className="overflow-y-auto p-4">
            {TaskLoading ? (
              // ✅ Show shimmer placeholders
              [...Array(4)].map((_, index) => (
                <ShimmerTaskCard key={index} />
              ))
            ) : filteredTasks.length === 0 ? (
              // ✅ Show empty state
              <div className="flex flex-col items-center justify-center space-y-4 text-center text-gray-500 mt-10">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/4076/4076500.png"
                  alt="No tasks"
                  className="w-28 h-28 opacity-70"
                />
                <h2 className="text-2xl font-semibold text-gray-600">
                  No Tasks Found
                </h2>
                <p className="text-gray-400">
                  You don’t have any tasks yet. Click below to create your first
                  one!
                </p>
                <button
                  onClick={() => setShowRightSidebar(true)}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
                >
                  <Plus size={18} /> Create Task
                </button>
              </div>
            ) : (
              // ✅ Show tasks list
              <Task_date_categrzn
                ALL_task={filteredTasks} 
                user_info={user_info}
                handleEdit ={(taskId) => {
                  console.log("calling this", taskId)
                  setShowEditSidebar(true);
                  setTaskId(taskId);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Task_page;
