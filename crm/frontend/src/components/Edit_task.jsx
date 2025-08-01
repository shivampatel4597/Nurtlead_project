import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import { updateTask, getTask } from '../redux/features/taskSlice';
import { fetchUsers } from '../redux/features/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const Edit_task = ({ showEditSidebar, setShowEditSidebar, taskId }) => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const ALL_task = useSelector((state) => state.task.task);

  const editableTask = ALL_task.find((task) => task._id === taskId);

  const { register, handleSubmit, control, reset } = useForm();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const options = users.map((user) => ({
    value: user.userId,
    label: user.name,
  }));

  const categoryOptions = [
    { value: 'Content & Design', label: 'Content & Design' },
    { value: 'Video Editing', label: 'Video Editing' },
    { value: 'Graphic Design', label: 'Graphic Design' },
    { value: 'Social Media Posting', label: 'Social Media Posting' },
    { value: 'Meta Ad', label: 'Meta Ad' },
    { value: 'LMS', label: 'LMS' },
    { value: 'Website', label: 'Website' },
    { value: 'Landing Page', label: 'Landing Page' },
    { value: 'E-Commerce', label: 'E-Commerce' },
    { value: 'Customer Support', label: 'Customer Support' },
    { value: 'Email', label: 'Email' },
    { value: 'Meeting', label: 'Meeting' },
    { value: 'Call', label: 'Call' },
    { value: 'Other', label: 'Other' },
  ];

  // Prefill form when editableTask is available
  useEffect(() => {
    if (editableTask) {
      reset({
        title: editableTask.title,
        category: categoryOptions.find((opt) => opt.value === editableTask.category),
        assignedTo: editableTask.assignedTo.map((userId) => {
          const user = users.find((u) => u.userId === userId);
          return { value: userId, label: user?.name || 'Unknown' };
        }),
        startDate: editableTask.startDate?.split('T')[0],
        dueDate: editableTask.dueDate?.split('T')[0],
        priority: editableTask.priority,
        status: editableTask.status,
      });
    }
  }, [editableTask, reset, users]);

  const onSubmit = async (data) => {

    console.log(data)
    const payload = {
      ...data,
      assignedTo: data.assignedTo.map((item) => item.value),
      category: data.category.value,
    };
    setShowEditSidebar(false);
    const result = await dispatch(updateTask({update:payload, id:editableTask._id}));
    dispatch(getTask());

    if (updateTask.fulfilled.match(result)) {
      toast.success(result.payload.message);
    } else {
      toast.error(result.payload?.message || 'Something went wrong');
    }
  };

  // Don’t render if no task is selected
  if (!editableTask) return null;

  return (
    <div className={`fixed top-0 right-0 h-full w-1/2 bg-[#171724] overflow-y-auto text-white p-6 transform ${showEditSidebar ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Edit Task</h2>
        <button
          className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm font-medium"
          onClick={() => setShowEditSidebar(false)}
        >
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title */}
        <div className="flex flex-col rounded-lg py-2 px-1 bg-[#171724]">
          <label htmlFor="title" className="text-md text-gray-400 mb-1">Title <span className="text-red-600">*</span></label>
          <div className="border-1 border-gray-500 rounded-md px-2 py-1">
            <input {...register('title')} id="title" type="text" className="w-full text-lg text-white bg-transparent focus:outline-none" placeholder="Write your task" />
          </div>
        </div>

        {/* Category */}
        <div className="flex flex-col rounded-lg py-2 px-1 bg-[#171724]">
          <label htmlFor="category" className="text-md text-gray-400 mb-1">Category <span className="text-red-600">*</span></label>
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={categoryOptions}
                placeholder="Select..."
                styles={{
                  control: (base) => ({ ...base, backgroundColor: "#171724", color: 'white' }),
                  singleValue: (base) => ({ ...base, color: 'white', fontWeight: "bold" }),
                  option: (base) => ({
                    ...base,
                    backgroundColor: '#1f2937',
                    color: 'white',
                    fontWeight: 'bold',
                  }),
                }}
              />
            )}
          />
        </div>

        {/* Assigned Users */}
        <div className="flex flex-col rounded-lg py-2 px-1 bg-[#171724]">
          <label htmlFor="assignedTo" className="text-md text-gray-400 mb-1">Responsible Persons <span className="text-red-600">*</span></label>
          <Controller
            name="assignedTo"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                isMulti
                options={options}
                styles={{
                  control: (base) => ({ ...base, backgroundColor: "#171724", color: 'white' }),
                  multiValue: (base) => ({ ...base, backgroundColor: 'blue' }),
                  multiValueLabel: (base) => ({ ...base, color: 'white', fontWeight: "bold" }),
                  option: (base) => ({
                    ...base,
                    backgroundColor: '#1f2937',
                    color: 'white',
                    fontWeight: 'bold',
                  }),
                }}
              />
            )}
          />
        </div>

        {/* Dates */}
        <div className="flex items-center gap-2">
          <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 bg-[#171724]">
            <label htmlFor="startDate" className="text-md text-gray-400 mb-1">Start Date <span className="text-red-600">*</span></label>
            <div className="border-1 border-gray-500 rounded-md px-2 py-1">
              <input
                {...register('startDate')}
                type="date"
                id="startDate"
                className="w-full text-lg text-gray-500 bg-transparent focus:outline-none"
              />
            </div>
          </div>
          <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 bg-[#171724]">
            <label htmlFor="dueDate" className="text-md text-gray-400 mb-1">Due Date <span className="text-red-600">*</span></label>
            <div className="border-1 border-gray-500 rounded-md px-2 py-1">
              <input
                {...register('dueDate')}
                type="date"
                id="dueDate"
                className="w-full text-lg text-gray-500 bg-transparent focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Priority and Status */}
        <div className="flex items-center gap-2">
          <div className="w-1/2 flex flex-col rounded-lg py-2 px-1 bg-[#171724]">
            <label htmlFor="priority" className="text-md text-gray-400 mb-1">Priority <span className="text-red-600">*</span></label>
            <div className="border-1 border-gray-500 px-2 py-1 rounded-md">
              <select {...register('priority')} className="w-full text-lg py-1 text-white bg-[#171724] focus:outline-none">
                <option value="">Select...</option>
                <option value="high">High</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
              </select>
            </div>
          </div>

          <div className="w-1/2 flex flex-col rounded-lg py-2 px-1 bg-[#171724]">
            <label htmlFor="status" className="text-md text-gray-400 mb-1">Status <span className="text-red-600">*</span></label>
            <div className="border-1 border-gray-500 px-2 py-1 rounded-md">
              <select {...register('status')} className="w-full text-lg py-1 text-white bg-[#171724] focus:outline-none">
                <option value="">Select...</option>
                <option value="pending">Pending</option>
                <option value="inprogress">Inprogress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={() => reset()}
            className="bg-red-600 px-4 py-2 rounded text-white hover:bg-red-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700"
          >
            Save Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default Edit_task;
