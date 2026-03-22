import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { updateTask, getTask } from '../redux/features/taskSlice';
import { fetchUsers } from '../redux/features/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
  Button,
} from "@/components/ui/button";
import {
  Input,
} from "@/components/ui/input";
import {
  Label,
} from "@/components/ui/label";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Select as ShadSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

// For multi-select, we still need react-select — Shadcn doesn’t have built-in multiselect yet
import Select from 'react-select';

const Edit_task = ({ showEditSidebar, setShowEditSidebar, taskId }) => {
  
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
// console.log(users)
  const ALL_task = useSelector((state) => state.task.task);
  // console.log("ALL_task", ALL_task)
  const editableTask = ALL_task.find((task) => task.id === taskId);
// console.log("editableTask", editableTask)
  const { register, handleSubmit, control, reset, setValue, watch } = useForm();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

const options = users&&users.map((user)=>({
     value:user.details.userId,  label: user.details.name
}))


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

  useEffect(() => {
    if (editableTask) {
      reset({
        title: editableTask.title,
        category: editableTask.category,
        assignedTo: (editableTask?.assignedTo || []).map((user) => {
          const foundUser = users.find((u) => u.details.userId === user.details.userId);
          return { value: foundUser?.details?.userId, label: foundUser?.details?.name || 'Unknown' };
        }),
        startDate: new Date(editableTask.startDate?.split('T')[0]),
        dueDate: new Date(editableTask.dueDate?.split('T')[0]),
        priority: editableTask.priority,
        status: editableTask.status,
      });
    }
  }, [editableTask, reset, users]);

  const onSubmit = async (data) => {

    // console.log(data)
const payload = {
  ...data,
    assignedTo: data.assignedTo?.map(
      item => item.value 
    ),
    
      category: data.category,
    };

    // console.log("payload", payload)
    setShowEditSidebar(false);
    const result = await dispatch(updateTask({ update: payload, id: editableTask.id }));
    dispatch(getTask());

    if (updateTask.fulfilled.match(result)) {
      toast.success(result.payload.message);
    } else {
      toast.error(result.payload?.message || 'Something went wrong');
    }
  };

  if (!editableTask) return null;

  return (
    <div className={`fixed top-0 right-0 h-full w-1/2 bg-background border-1 overflow-y-auto p-6 transform ${showEditSidebar ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Edit Task</h2>
        <Button variant="destructive" size="sm" onClick={() => setShowEditSidebar(false)}>
          Close
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" placeholder="Write your task" {...register('title')} />
        </div>

      {/* Category */}
<div className="space-y-2 w-full">
  <Label>Category</Label>
  <Controller
    name="category"
    control={control}
    render={({ field }) => (
      <ShadSelect
        value={field.value}
        onValueChange={(val) => field.onChange(val)}
      >
        <SelectTrigger className="w-full">   {/* <-- force full width */}
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent className="w-full">    {/* optional, to match width */}
          {categoryOptions.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </ShadSelect>
    )}
  />
</div>


        {/* Assigned Users (multiselect with react-select) */}
        <div className="space-y-2">
          <Label>Responsible Persons</Label>
          <Controller
            name="assignedTo"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                isMulti
                options={options}
                styles={{
                  control: (base) => ({ ...base, backgroundColor: "hsl(var(--background))" }),
                  multiValue: (base) => ({ ...base, border: '1px', borderRadius:'20px', padding:"1px" }),
                  multiValueLabel: (base) => ({ ...base, color: 'red', fontWeight: "bold" }),
                  option: (base, state) => ({
                    ...base,
                    backgroundColor: state.isFocused ? 'gray' : 'hsl(var(--background))',
                    color: 'white',
                  }),
                }}
              />
            )}
          />
        </div>

        {/* Dates using Popover + Calendar */}
      <div className="flex gap-4">

  {/* ---------- START DATE ---------- */}
  <div className="flex-1 space-y-2">
    <Label>Start Date</Label>

    <Controller
      name="startDate"
      control={control}
      render={({ field }) => (
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left"
            >
              {field.value
                ? format(field.value, "PPP")
                : "Pick a date"}
            </Button>
          </PopoverTrigger>

          <PopoverContent align="start" className="p-0">
            <Calendar
              mode="single"
              selected={field.value}
              onSelect={field.onChange}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      )}
    />
  </div>

  {/* ---------- DUE DATE ---------- */}
  <div className="flex-1 space-y-2">
    <Label>Due Date</Label>

    <Controller
      name="dueDate"
      control={control}
      render={({ field }) => (
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left"
            >
              {field.value
                ? format(field.value, "PPP")
                : "Pick a date"}
            </Button>
          </PopoverTrigger>

          <PopoverContent align="start" className="p-0">
            <Calendar
              mode="single"
              selected={field.value}
              onSelect={field.onChange}
              disabled={(date) =>
                control._formValues.startDate &&
                date < control._formValues.startDate
              }
              initialFocus
            />
          </PopoverContent>
        </Popover>
      )}
    />
  </div>

</div>


  {/* Priority */}
<div className="space-y-2 w-full">
  <Label>Priority</Label>
  <Controller
    name="priority"
    control={control}
    render={({ field }) => (
      <ShadSelect
        value={field.value}
        onValueChange={(val) => field.onChange(val)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent className="w-full">
          <SelectItem value="HIGH">High</SelectItem>
          <SelectItem value="MEDIUM">Medium</SelectItem>
          <SelectItem value="LOW">Low</SelectItem>
        </SelectContent>
      </ShadSelect>
    )}
  />
</div>


  {/* Status */}
<div className="space-y-2 w-full">
  <Label>Status</Label>
  <Controller
    name="status"
    control={control}
    render={({ field }) => (
      <ShadSelect
        value={field.value}
        onValueChange={(val) => field.onChange(val)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent className="w-full">
            <SelectItem value="PENDING">PENDING</SelectItem>
          <SelectItem value="INPROGRESS">In Progress</SelectItem>
          <SelectItem value="COMPLETED">Completed</SelectItem>
        </SelectContent>
      </ShadSelect>
    )}
  />
</div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <Button type="button" variant="destructive" onClick={() => reset()}>
            Cancel
          </Button>
          <Button type="submit">
            Save Task
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Edit_task;
