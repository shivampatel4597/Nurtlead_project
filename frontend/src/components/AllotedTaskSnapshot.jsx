import {
  format,
  isWithinInterval,
  addWeeks,
  startOfWeek,
  endOfWeek,
  isBefore,
} from "date-fns";
import { parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";

export default function AllotedTaskSnapshot({ tasks }) {
  const [displayedTask, setDisplayTask] = useState([]);
  const [activeTab, setActiveTab] = useState("this");
  const navigate = useNavigate();

  const today = new Date();

  const thisWeekStart = startOfWeek(today, { weekStartsOn: 1 });
  const thisWeekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const nextWeekStart = addWeeks(thisWeekStart, 1);
  const nextWeekEnd = addWeeks(thisWeekEnd, 1);

  const thisWeekTasks = () => {
    const filteredTask = tasks?.filter((task) =>
      isWithinInterval(parseISO(task.startDate), {
        start: thisWeekStart,
        end: thisWeekEnd,
      })
    );
    setDisplayTask(filteredTask);
    setActiveTab("this");
  };

  const nextWeekTasks = () => {
    const filteredTask = tasks?.filter((task) =>
      isWithinInterval(parseISO(task.startDate), {
        start: nextWeekStart,
        end: nextWeekEnd,
      })
    );
    setDisplayTask(filteredTask);
    setActiveTab("next");
  };

  useEffect(() => {
    if (tasks && tasks.length > 0) {
      thisWeekTasks();
    }
  }, [tasks]);

  const TaskRow = ({ task }) => (
    <div className="flex items-center justify-between bg-gray-50 rounded-2xl px-4 py-4">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <CheckCircle className="text-gray-500" />
        <span className="font-semibold text-gray-900">
          {task.title}
        </span>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        {/* Priority */}
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold
            ${
              task.priority === "High"
                ? "bg-red-100 text-red-600"
                : task.priority === "Medium"
                ? "bg-orange-100 text-orange-600"
                : "bg-green-100 text-green-600"
            }`}
        >
          {task.priority?.toUpperCase()}
        </span>

        {/* Status */}
        {isBefore(new Date(task.dueDate), new Date()) &&
        task.status !== "completed" ? (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-600">
            OVERDUE
          </span>
        ) : (
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold
              ${
                task.status === "inprogress"
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-green-100 text-green-600"
              }`}
          >
            {task.status?.toUpperCase()}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          Allotted Tasks
        </h2>

        <button
          onClick={() => navigate("/alloted_task")}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full font-medium"
        >
          View All →
        </button>
      </div>

      {/* TABS */}
      <div className="flex gap-3">
        <button
          onClick={thisWeekTasks}
          className={`px-5 py-2 rounded-full font-medium
            ${
              activeTab === "this"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-800"
            }`}
        >
          This week
        </button>

        <button
          onClick={nextWeekTasks}
          className={`px-5 py-2 rounded-full font-medium
            ${
              activeTab === "next"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-800"
            }`}
        >
          Next week
        </button>
      </div>

      {/* TASK LIST */}
      <div className="space-y-3 max-h-56 overflow-y-auto">
        {displayedTask.length > 0 ? (
          displayedTask.map((task, idx) => (
            <TaskRow key={idx} task={task} />
          ))
        ) : (
          <p className="text-center text-gray-400 text-sm">
            No tasks found
          </p>
        )}
      </div>
    </div>
  );
}
