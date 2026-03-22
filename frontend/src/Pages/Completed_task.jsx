import React, { useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Plus , Search, EllipsisVertical, CalendarDays, Star, Trash2 } from 'lucide-react'
import { getTask, getAll_CreatedTask } from '../redux/features/taskSlice'
import Task_date_categrzn from '../components/Task_date_categrzn'
import Add_task from '../components/Add_task'
import Edit_task from '../components/Edit_task'
import { format, isBefore } from 'date-fns'
import {Card}  from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, Calendar } from "lucide-react"
import { deleteCompletedTask } from '../redux/features/taskSlice'
import { deleteTask } from '../redux/features/taskSlice'
// ---- Adjust this to your backend route if different ----
const TASKS_API = import.meta?.env?.VITE_TASKS_API || '/api/tasks'
// e.g. single delete:  DELETE /api/tasks/:id
//      bulk delete:    POST   /api/tasks/bulk-delete { ids: [...] }

const statusColors = {
  completed: "bg-green-100 text-green-700",
  inprogress: "bg-yellow-100 text-yellow-700",
}

const priorityColors = {
  high: "bg-red-500 text-white px-2 rounded-sm",
  medium: "bg-blue-500 text-white px-2 rounded-sm",
  low: "bg-yellow-500 text-white px-2 rounded-sm",
}

const Completed_task = () => {
  const dispatch = useDispatch()
  const ALL_task = useSelector(state => state.task.allTask).filter((task)=>String(task.status).toLowerCase()==="completed")

  const [search, setSearch] = useState("")
  const [debouncedsearch, setDebouncedSearch] = useState(search)
  const [selectedIds, setSelectedIds] = useState([])

  // Re-fetch
  useEffect(() => {
    dispatch(getAll_CreatedTask())
  }, [dispatch])

  // Debounce (kept from your file)
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(t)
  }, [search])

  // Build stable list of ids (fallbacks if _id missing)
  const allIds = useMemo(
    () => ALL_task.map((t, i) => t?._id || t?.id || String(i)),
    [ALL_task]
  )
  const allSelected = selectedIds.length > 0 && selectedIds.length === allIds.length

  const toggleOne = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const toggleAll = () => {
    setSelectedIds(prev => (prev.length === allIds.length ? [] : allIds))
  }

  // ---- Deletion helpers using fetch (no slice changes required) ----
  const deleteOne = async (id) => {
    console.log(id)
    if (!id) return
    try {

      // Refresh list
      dispatch(deleteTask({id}))
      dispatch(getAll_CreatedTask())
      // Also unselect if selected
      setSelectedIds(prev => prev.filter(x => x !== id))
    } catch (e) {
      console.error('Delete failed', e)
    }
  }

  
  const deleteSelected = async () => {
    if (selectedIds.length === 0) return
dispatch(deleteCompletedTask(selectedIds))
  }

  return (
    <>
      <div className='flex flex-col min-h-screen'>
        <div className='py-4'>
          <h1 className='font-bold text-xl text-black mb-4'>Tasks</h1>

          <div className="min-h-screen bg-gray-100 flex justify-center">
            <Card className="w-full max-w-6xl bg-white shadow-md rounded-lg p-6">

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <span className="text-gray-800">Filtered Tasks</span>
                </h2>
                <span className="text-gray-600 font-medium">Total: {ALL_task.length}</span>
              </div>

              {ALL_task.length > 0 && (
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleAll}
                    />
                    <span className="text-gray-700 text-sm">Select All</span>
                  </div>
                  <Button
                    onClick={deleteSelected}
                    disabled={selectedIds.length === 0}
                    className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    size="sm"
                  >
                    Delete Selected
                  </Button>
                </div>
              )}

              <div className="space-y-4">
                {ALL_task.map((task, index) => {
                  const id = task?._id || task?.id || String(index)
                  const statusKey = String(task.status || '').toLowerCase().replace(/\s+/g, '')
                  const isTaskOverdue = isBefore(new Date(task.dueDate), new Date()) && statusKey !== 'completed'

                  return (
                    <div
                      key={id}
                      className="border rounded-lg p-4 hover:shadow-sm transition bg-white"
                    >
                      <div className="flex justify-between items-start">
                        <div className='flex items-center gap-3'>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(id)}
                            onChange={() => toggleOne(id)}
                          />
                          <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
                          {task.category && (
                            <p className="text-gray-500 text-sm">{task.category}</p>
                          )}
                          {task.priority && (
                            <p className={`${priorityColors[String(task.priority).toLowerCase()] || ''} capitalize`}>
                              {task.priority}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          {isTaskOverdue ? (
                            <Badge className="bg-red-100 text-red-700 capitalize">Overdue</Badge>
                          ) : (
                            <Badge className={`${statusColors[statusKey] || 'bg-gray-100 text-gray-700'} capitalize`}>
                              {task.status}
                            </Badge>
                          )}

                          <button
                            aria-label="Delete task"
                            className="p-2 rounded-md hover:bg-red-50"
                            onClick={() => deleteOne(id)}
                          >
                            <Trash2 size={18} className="text-red-600" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between flex-col sm:flex-row sm:items-center sm:gap-6 mt-2 text-gray-600 text-sm">
                        <div className="flex items-center gap-2 flex-wrap">
                          {(task.assignedToNames ?? []).map((name, idx) => (
                            <div key={idx} className='flex items-center gap-2'>
                              <User size={16} color={"blue"} />
                              <span>{name}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Calendar size={16} color={"red"} />
                          <span>Due: {format(new Date(task.dueDate), "MMM dd, yyyy")}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}

export default Completed_task
