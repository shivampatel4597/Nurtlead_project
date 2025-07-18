import React, { useEffect, useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Search } from 'lucide-react';
import { fetchAllotedTask } from '../redux/features/taskSlice';
// import { allotedTask } from '../redux/features/taskSlice';
import Task_date_categrzn from '../components/Task_date_categrzn';

const Alloted_task = () => {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const dispatch = useDispatch();

  const ALL_task = useSelector((state) => state.task.allotedTask);
  const user_info = useSelector((state) => state.auth.user); // ✅ Current user info

  // Fetch all tasks
  useEffect(() => {
    dispatch(fetchAllotedTask());
  }, [dispatch]);

  // Debounce search input
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timeout);
  }, [search]);

  // ✅ Filter tasks assigned to the logged-in user
  const myTasks = useMemo(() => {
    return ALL_task?.filter((task) => {
      const isAssigned =
        typeof task.assignedTo === 'object'
          ? task.assignedTo._id === user_info._id
          : task.assignedTo === user_info._id;

      const matchesSearch =
        task.title?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        task.description?.toLowerCase().includes(debouncedSearch.toLowerCase());

      return isAssigned && matchesSearch;
    });
  }, [ALL_task, user_info, debouncedSearch]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="py-4">
        <h1 className="font-bold text-xl text-white">Allotted Tasks</h1>
      </div>

      <div className="flex-1 flex flex-col bg-[#1E1E2D] border-1 border-gray-700 rounded-md">
        {/* Search Bar */}
        <div className="p-[2vw] flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 px-4 py-2 border-2 border-gray-600 rounded-md bg-[#33333C]">
            <Search size={17} style={{ color: 'gray' }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="md:w-64 text-white bg-transparent focus:outline-none"
              placeholder="Search Task"
              type="text"
            />
          </div>
        </div>

        <hr className="text-gray-300 mt-4" />

        {/* ✅ Show assigned tasks */}
        <Task_date_categrzn ALL_task={myTasks} />
      </div>
    </div>
  );
};

export default Alloted_task;