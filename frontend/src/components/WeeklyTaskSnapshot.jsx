import { 
  format, 
  isWithinInterval, 
  addWeeks, 
  startOfWeek, 
  endOfWeek, 
  isBefore 
} from "date-fns";
import { parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";

export default function WeeklyTaskSnapshot({ tasks }) {
  const [displayedTask, setDisplayedTask] = useState([]);
  const navigate = useNavigate();

  const today = new Date();

  // Define week ranges
  const thisWeekStart = startOfWeek(today, { weekStartsOn: 1 });
  const thisWeekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const nextWeekStart = addWeeks(thisWeekStart, 1);
  const nextWeekEnd = addWeeks(thisWeekEnd, 1);

  // Filter: This week
  const showThisWeekTasks = () => {
    const filteredTasks = tasks?.filter(task =>
      isWithinInterval(parseISO(task.startDate), { start: thisWeekStart, end: thisWeekEnd })
    );
    setDisplayedTask(filteredTasks);
  };

  // Filter: Next week
  const showNextWeekTasks = () => {
    const filteredTasks = tasks?.filter(task =>
      isWithinInterval(parseISO(task.startDate), { start: nextWeekStart, end: nextWeekEnd })
    );
    setDisplayedTask(filteredTasks);
  };

  // Default view: show this week’s tasks
  useEffect(() => {
    if (tasks && tasks.length > 0) {
      showThisWeekTasks();
    }
  }, [tasks]);

  const TaskCard = ({ task }) => (
    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow-sm">
      <div>
        <div className="font-semibold text-gray-800">{task.title}</div>
        <div className="text-sm text-gray-500">
          {/* Example: Due {format(parseISO(task.dueDate), "MMM d")} */}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Priority badge */}
        <span
          className={`px-2 py-1 rounded-lg text-xs font-medium ${
            task.priority === "High"
              ? "bg-red-100 text-red-600"
              : task.priority === "Medium"
              ? "bg-yellow-100 text-yellow-600"
              : "bg-green-100 text-green-600"
          }`}
        >
          {task.priority}
        </span>

        {/* Status / Overdue badge */}
        {isBefore(new Date(task.dueDate), new Date()) && task.status !== "completed" ? (
          <Badge className="bg-red-100 text-red-700 capitalize">Overdue</Badge>
        ) : (
          <span
            className={`px-2 py-1 rounded-lg text-xs font-medium ${
              task.status === "inprogress"
                ? "bg-yellow-100 text-yellow-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {task.status}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className="max-w-md bg-white rounded-2xl shadow-md shadow-gray-500 p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-black">Assigned Task</h2>
        <button
          onClick={() => navigate("/create_task")}
          className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-md font-medium text-md shadow-md shadow-gray-500"
        >
          View All →
        </button>
      </div>

      {/* Tabs for week selection */}
      <div className="flex space-x-2">
        <button
          onClick={showThisWeekTasks}
          className="bg-yellow-400 text-black font-medium px-4 py-1 rounded-sm cursor-pointer"
        >
          This week
        </button>
        <button
          onClick={showNextWeekTasks}
          className="bg-blue-700 text-white font-medium px-4 py-1 rounded-sm cursor-pointer"
        >
          Next week
        </button>
      </div>

      {/* Task list */}
      <div className="space-y-2 overflow-y-auto h-40">
        {displayedTask.length > 0 ? (
          displayedTask.map((task, idx) => <TaskCard key={idx} task={task} />)
        ) : (
          <p className="text-gray-400 text-sm">No tasks to display</p>
        )}
      </div>
    </div>
  );
}
