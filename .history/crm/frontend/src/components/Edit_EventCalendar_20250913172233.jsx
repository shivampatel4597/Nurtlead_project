import React from "react";
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { X, Calendar, Clock } from "lucide-react";

const Edit_EventCalendar = ({ showForm, setShowForm, timeSlot, events, onAddEvent }) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      start: timeSlot.start || null,
      end: timeSlot.end || null,
      title: "",
    },
  });

  const onSubmit = (data) => {
    onAddEvent({
      id: Date.now(),
      title: data.title,
      start: data.start,
      end: data.end,
    });
    setShowForm(false);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative bg-white shadow-xl rounded-2xl p-6 max-w-md mx-auto border border-gray-100"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-gray-800">Create New Event</h2>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <X size={18} className="text-gray-600" />
        </button>
      </div>

      {/* Title Input */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          placeholder="Write your event title..."
          type="text"
          {...register("title", { required: "Title is required" })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        />
        {errors.title && (
          <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>
        )}
      </div>

      {/* Start Time */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
        <div className="relative">
          <Controller
            name="start"
            control={control}
            rules={{ required: "Start time is required" }}
            render={({ field }) => (
              <DatePicker
                placeholderText="Select date & time"
                showTimeSelect
                timeFormat="hh:mm aa"
                timeIntervals={30}
                dateFormat="d MMM yyyy, h:mm aa"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                selected={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <Calendar size={16} className="absolute left-3 top-3 text-gray-400" />
        </div>
        {errors.start && (
          <p className="text-sm text-red-500 mt-1">{errors.start.message}</p>
        )}
      </div>

      {/* End Time */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
        <div className="relative">
          <Controller
            name="end"
            control={control}
            rules={{ required: "End time is required" }}
            render={({ field }) => (
              <DatePicker
                placeholderText="Select date & time"
                showTimeSelect
                timeFormat="hh:mm aa"
                timeIntervals={30}
                dateFormat="d MMM yyyy, h:mm aa"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                selected={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <Clock size={16} className="absolute left-3 top-3 text-gray-400" />
        </div>
        {errors.end && (
          <p className="text-sm text-red-500 mt-1">{errors.end.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg shadow-md transition"
      >
        Add Event
      </button>
    </form>
  );
};

export default Edit_EventCalendar;
