import { format, isThisWeek, isWithinInterval, addWeeks, startOfWeek, endOfWeek, isBefore } from "date-fns";
import { parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge"
import { useState } from "react";
import { useEffect } from "react";


export default function AllotedTaskSnapshot({ tasks }) {
console.log("alloted task", tasks)
  const [displayedTask, setDisplayTask] = useState([])

  const navigate = useNavigate()
  // console.log(tasks)
  const today = new Date();

  // Define week ranges
  const thisWeekStart = startOfWeek(today, { weekStartsOn: 1 });
  const thisWeekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const nextWeekStart = addWeeks(thisWeekStart, 1);
  const nextWeekEnd = addWeeks(thisWeekEnd, 1);

  // Filter tasks
  const thisWeekTasks = () => {
    const filteredTask = tasks?.filter(task =>
      isWithinInterval(parseISO(task.startDate), { start: thisWeekStart, end: thisWeekEnd }));
    setDisplayTask(filteredTask)
  }
  const nextWeekTasks = () => {
   const filteredTask =    tasks.filter(task =>
      isWithinInterval(parseISO(task.startDate), { start: nextWeekStart, end: nextWeekEnd }) );
      setDisplayTask(filteredTask)
  }


    // ✅ Show this week's tasks when component first renders
  useEffect(() => {
    if (tasks && tasks.length > 0) {
      thisWeekTasks();
    }
  }, [tasks]); // re-run if tasks change
  const TaskCard = ({ task }) => (
    <div className="   flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow-sm">
      <div>
        <div className="font-semibold text-gray-800">{task.title}</div>
        <div className="text-sm text-gray-500">
          {/* Assigned to {task.assigned} • Due {format(parseISO(task.due), "MMM d")} */}
        </div>
      </div>
      <span className={`px-2 py-1 rounded-lg text-xs font-medium
        ${task.priority === "High" ? "bg-red-100 text-red-600" :
          task.priority === "Medium" ? "bg-yellow-100 text-yellow-600" :
            "bg-green-100 text-green-600"}`}>
        {task.priority}
      </span>

      {isBefore(new Date(task.dueDate), new Date()) && task.status !== "completed" ? <Badge className="bg-red-100 text-red-700 capitalize">Overdue</Badge>
        :

        <span className={`px-2 py-1 rounded-lg text-xs font-medium
        ${task.status === "inprogress" ? "bg-yellow-100 text-yellow-600" :
            "bg-green-100 text-green-600"}`}>
          {task.status}
        </span>
      }

    </div>
  );

  return (
    <div className="max-w-md  bg-white rounded-2xl shadow-md shadow-gray-500 p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-black ">Allotted Task</h2>
        <button onClick={() => navigate('/alloted_task')} className="cursor-pointer bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-md font-medium text-md shadow-md shadow-gray-500">
          View All →
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2">
        <button
          onClick={thisWeekTasks}
          className="bg-yellow-400 text-black font-medium px-4 py-1 rounded-sm cursor-pointer"
        >
          This week
        </button>
        <button
          onClick={nextWeekTasks}
          className="bg-blue-700 text-white font-medium px-4 py-1 rounded-sm cursor-pointer"
        >
          Next week
        </button>

      </div>


      {/* tasks  */}
      <div>

        <div className="space-y-2  overflow-y-auto h-40">
          {displayedTask.length > 0 ? (
            displayedTask.map((task, idx) => <TaskCard key={idx} task={task} />)
          ) : (
            <p className="text-gray-400 text-sm">No tasks next week</p>
          )}
        </div>
      </div>
    </div>
  );
}
