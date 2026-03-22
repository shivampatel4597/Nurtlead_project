import React, { useEffect, useState, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getAll_CreatedTask } from '../redux/features/taskSlice'
import { format, isBefore, isAfter, parseISO } from 'date-fns'
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Calendar } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Calendar as CalendarPicker } from "@/components/ui/calendar"

const statusColors = {
  completed: "bg-green-100 text-green-700",
  inprogress: "bg-yellow-100 text-yellow-700",
  todo: "bg-gray-100 text-gray-700",
}

const priorityColors = {
  high: "bg-red-500 text-white px-2 rounded-sm",
  medium: "bg-blue-500 text-white px-2 rounded-sm",
  low: "bg-yellow-500 text-white px-2 rounded-sm",
}

const Admin_alltask = () => {
  const dispatch = useDispatch()
  const allTaskFromStore = useSelector(state => state.task.allTask)
// console.log(allTaskFromStore)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)

  useEffect(() => {
    dispatch(getAll_CreatedTask())
  }, [dispatch])

  // Debounce search
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search)
    }, 300)
    return () => clearTimeout(timeout)
  }, [search])

  // Filtering logic
  const filteredTasks = useMemo(() => {
    return allTaskFromStore.filter(task => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase())

      const matchesStatus =
        statusFilter === "all" || task.status.toLowerCase() === statusFilter

      const matchesPriority =
        priorityFilter === "all" || task.priority.toLowerCase() === priorityFilter

      const due = parseISO(task.dueDate)
      const matchesDate =
        (!startDate || !isBefore(due, startDate)) &&
        (!endDate || !isAfter(due, endDate))

      return matchesSearch && matchesStatus && matchesPriority && matchesDate
    })
  }, [allTaskFromStore, debouncedSearch, statusFilter, priorityFilter, startDate, endDate])

  // Reset all filters
  const handleResetFilters = () => {
    setSearch("")
    setDebouncedSearch("")
    setStatusFilter("all")
    setPriorityFilter("all")
    setStartDate(null)
    setEndDate(null)
  }

  return (
    <div className='flex flex-col min-h-screen'>
      <div className='py-4'>
        <h1 className='font-bold text-xl text-black mb-4'>Tasks</h1>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-4 items-center">
          {/* Search filter */}
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64"
          />

          {/* Status filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
      
              <SelectItem value="inprogress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          {/* Priority filter */}
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          {/* Date range filters */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-40 justify-start">
                {startDate ? format(startDate, "MMM dd, yyyy") : "Start date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0">
              <CalendarPicker mode="single" selected={startDate} onSelect={setStartDate} />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-40 justify-start">
                {endDate ? format(endDate, "MMM dd, yyyy") : "End date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0">
              <CalendarPicker mode="single" selected={endDate} onSelect={setEndDate} />
            </PopoverContent>
          </Popover>

          {/* Reset filters button */}
          <Button variant="outline" onClick={handleResetFilters}>
            Reset Filters
          </Button>
        </div>

        {/* Task list */}
        <div className="min-h-screen bg-gray-100 flex justify-center">
          <Card className="w-full max-w-6xl bg-white shadow-md rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <span className="text-gray-800">Filtered Tasks</span>
              </h2>
              <span className="text-gray-600 font-medium">Total: {filteredTasks.length}</span>
            </div>

            <div className="space-y-4">
              {filteredTasks.map((task, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 hover:shadow-sm transition bg-white"
                >
                  <div className="flex justify-between items-start">
                    <div className='flex items-center gap-8'>
                      <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
                      {task.category && (
                        <p className="text-gray-500 text-sm">{task.category}</p>
                      )}
                      {task.priority && (
                        <p className={`${priorityColors[task.priority.toLowerCase()]} capitalize`}>
                          {task.priority}
                        </p>
                      )}
                    </div>
                    {isBefore(new Date(task.dueDate), new Date()) && task.status.toLowerCase() !== "completed" ? (
                      <Badge className="bg-red-100 text-red-700 capitalize">Overdue</Badge>
                    ) : (
                      <Badge className={`${statusColors[task.status.toLowerCase()]} capitalize`}>
                        {task.status}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between flex-col sm:flex-row sm:items-center sm:gap-6 mt-2 text-gray-600 text-sm">
                    <div className="flex items-center gap-2 flex-wrap">
                      {task.assignedTo?.map((data, idx) => (
                        <div key={idx} className='flex items-center gap-2'>
                          <User size={16} color={"blue"} />
                          <span>{data.details.name}</span>
               
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={16} color={"red"} />
                      <span>Due: {format(new Date(task.dueDate), "MMM dd, yyyy")}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Admin_alltask
