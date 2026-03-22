import React from "react";
import { useForm, Controller } from "react-hook-form";
import { LoaderCircle, X } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, formatISO } from "date-fns";
import { useDispatch } from "react-redux";
import { createCalenderEvents } from "../redux/features/CalendarSlice";
import { toast } from "react-toastify";

const EventCalendarForm = ({ showForm, setShowForm, timeSlot }) => {

  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);


  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      start: timeSlot?.start || null,
      end: timeSlot?.end || null,
    },
  });





  const onSubmit = async (data) => {
    setLoading(true);

    const payload = {
      ...data,
      start: data.start ? formatISO(data.start, { representation: "complete" }) : null,
      end: data.end ? formatISO(data.end, { representation: "complete" }) : null,
    };

    const result = await dispatch(createCalenderEvents(payload));

    if (createCalenderEvents.fulfilled.match(result)) {
      toast.success(result.payload?.message || "Event created successfully!");
      setShowForm(false);
    } else {
      toast.error(result.payload?.message || "Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-1/3 bg-white border-l border-gray-200 shadow-lg overflow-y-auto p-6 transform ${showForm ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-500">Add New Event</h2>
        <button
          onClick={() => setShowForm(false)}
          className="hover:bg-gray-100 p-2 rounded-full transition cursor-pointer"
        >
          <X className="text-gray-600" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Title */}
        <div className="flex flex-col">
          <label className="text-lg font-medium text-gray-400 mb-1">
            Title <span className="text-red-600">*</span>
          </label>
          <div className="border border-gray-300 rounded-md px-3 py-2">
            <input
              type="text"
              placeholder="Enter event title"
              {...register("title", { required: "Title is required" })}
              className="w-full text-base text-gray-700 focus:outline-none"
            />
          </div>
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Start Time */}
        <div className="flex flex-col">
          <label className="text-lg font-medium text-gray-400 mb-1">
            Start Date & Time <span className="text-red-600">*</span>
          </label>
          <Controller
            name="start"
            control={control}
            rules={{ required: "Start time is required" }}
            render={({ field }) => (
              <DatePicker
                placeholderText="Select start date and time"
                selected={field.value}
                onChange={(date) => {
                  field.onChange(date);
                  if (date) {
                    const endDate = new Date(date.getTime() + 60 * 60 * 1000); // +1 hour
                    setValue("end", endDate); // ✅ use setValue instead of control.setValue
                  }
                }}
                showTimeSelect
                timeFormat="hh:mm aa"
                timeIntervals={30}
                dateFormat="dd-MM-yyyy h:mm aa"
                minDate={new Date()}
                className="w-full border border-gray-300 px-3 py-2 rounded-md text-gray-700 focus:outline-none"
              />
            )}
          />

          {errors.start && (
            <p className="text-red-500 text-sm mt-1">
              {errors.start.message}
            </p>
          )}
        </div>

        {/* End Time */}
        <div className="flex flex-col">
          <label className="text-lg font-medium text-gray-400 mb-1">
            End Date & Time <span className="text-red-600">*</span>
          </label>
          <Controller
            name="end"
            control={control}
            rules={{ required: "End time is required" }}
            render={({ field }) => (
              <DatePicker
                placeholderText="Select end date and time"
                selected={field.value}
                onChange={field.onChange}
                showTimeSelect
                timeFormat="hh:mm aa"
                timeIntervals={30}
                dateFormat="dd-MM-yyyy h:mm aa"
                minDate={watch("start") || new Date()}
                className="w-full border border-gray-300 px-3 py-2 rounded-md text-gray-700 focus:outline-none"
              />
            )}
          />
          {errors.end && (
            <p className="text-red-500 text-sm mt-1">{errors.end.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition cursor-pointer"
          >
            {loading ? (
              <LoaderCircle className="animate-spin w-5 h-5" />
            ) : (
              "Save Event"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventCalendarForm;
