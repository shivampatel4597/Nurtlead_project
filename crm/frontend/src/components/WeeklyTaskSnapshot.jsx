import { format, isThisWeek, isWithinInterval, addWeeks, startOfWeek, endOfWeek } from "date-fns";
import { parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";
import { isBefore } from "date-fns";
import {Badge} from "@/components/ui/badge"

export default function WeeklyTaskSnapshot({ tasks }) {
  const navigate = useNavigate()
  // console.log(tasks)
  const today = new Date();
  
  // Define week ranges
  const thisWeekStart = startOfWeek(today, { weekStartsOn: 1 });
  const thisWeekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const nextWeekStart = addWeeks(thisWeekStart, 1);
  const nextWeekEnd = addWeeks(thisWeekEnd, 1);

  // Filter tasks
  const thisWeekTasks = tasks.filter(task => 
    isWithinInterval(parseISO(task.startDate), { start: thisWeekStart, end: thisWeekEnd })
  );
  const nextWeekTasks = tasks.filter(task => 
    isWithinInterval(parseISO(task.startDate), { start: nextWeekStart, end: nextWeekEnd })
  );

  const TaskCard = ({ task }) => (
    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow-sm">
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
       {isBefore(new Date(task.dueDate), new Date())  && task.status !== "completed" ?      <Badge className="bg-red-100 text-red-700 capitalize">Overdue</Badge>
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
    <div className="max-w-md bg-white rounded-2xl shadow-md shadow-gray-500 p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-black">Assigned Task</h2>
        <button onClick={()=>navigate('/create_task')} className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-md font-medium text-md shadow-md shadow-gray-500">
          View All →
        </button>
      </div>

      {/* This Week */}
      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-2">This Week</h3>
        <div className="space-y-2">
          {thisWeekTasks.length > 0 ? (
            thisWeekTasks.map((task, idx) => <TaskCard key={idx} task={task} />)
          ) : (
            <p className="text-gray-400 text-sm">No tasks this week</p>
          )}
        </div>
      </div>

      {/* Next Week */}
      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-2">Next Week</h3>
        <div className="space-y-2">
          {nextWeekTasks.length > 0 ? (
            nextWeekTasks.map((task, idx) => <TaskCard key={idx} task={task} />)
          ) : (
            <p className="text-gray-400 text-sm">No tasks next week</p>
          )}
        </div>
      </div>
    </div>
  );
}
