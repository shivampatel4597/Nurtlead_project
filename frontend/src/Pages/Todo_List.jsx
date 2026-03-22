import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Pencil,
  Star,
  Sun,
  Calendar,
  ListTodo,
} from "lucide-react";
import { createTodo } from "../redux/features/todoSlice";
import { useSelector, useDispatch } from "react-redux";


export default function TodoApp() {

    const dispatch = useDispatch()

  const [categories, setCategories] = useState([
    { id: "My Day", name: "My Day", icon: <Sun size={16} /> },
    { id: "Important", name: "Important", icon: <Star size={16} /> },
    { id: "Planned", name: "Planned", icon: <Calendar size={16} /> },
  ]);


  const [selectedCategory, setSelectedCategory] = useState("My Day");
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [newCategory, setNewCategory] = useState("");
  const [showCategoryInput, setShowCategoryInput] = useState(false);


  console.log(tasks)
  const addTask = () => {
    if (!taskInput.trim()) return;
    if (editingTaskId) {
        let editedTask =  tasks.map((task) =>
          task.id === editingTaskId ? { ...task, text: taskInput } : task    )

         setTasks(editedTask);
      setEditingTaskId(null); 
    
     
    } else {
     
      dispatch(createTodo( {    
    
          text: taskInput,
          categoryId: selectedCategory,
          completed: false,
          important: false,
        })) 
   
    }
    setTaskInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => { 
console.log("working", id)
    let editToggle =   tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    setTasks(
      editToggle
    ); 
  };

  const toggleImportant = (id) => {
    console.log("toggling")
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, important: !task.important } : task
      )
    );
  };

  const startEdit = (task) => {
    setTaskInput(task.text);
    setEditingTaskId(task.id);
  };

  const addCategory = () => {
    if (!newCategory.trim()) return;
    setCategories([
      ...categories,
      { id: Date.now(), name: newCategory.trim(), icon: <ListTodo size={16} /> },
    ]);
    setNewCategory("");
    setShowCategoryInput(false);
  };

  const filteredTasks = tasks.filter(
    (task) => task.categoryId === selectedCategory
  );

  return (
    <div className="flex h-screen bg-white text-gray-800">
      {/* Sidebar */}
      <div className="w-64 border-r bg-white p-4 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <ListTodo size={18} /> ToDo
        </h2>
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`flex justify-between items-center p-2 rounded-lg cursor-pointer mb-2 ${
              selectedCategory === cat.id ? "bg-gray-200" : "hover:bg-gray-100"
            }`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <div className="flex items-center gap-2">
              {cat.icon}
              <span>{cat.name}</span>
            </div>
            <span className="text-sm text-gray-500">
              {tasks.filter((t) => t.categoryId === cat.id).length}
            </span>
          </div>
        ))}
        <button
          className="mt-4 text-blue-600 flex items-center"
          onClick={() => setShowCategoryInput(true)}
        >
          <Plus size={16} className="mr-2" /> New list
        </button>

        {showCategoryInput && (
          <div className="mt-3 flex">
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="border border-gray-300 rounded-l px-2 py-1 flex-1"
              placeholder="Category name"
            />
            <button
              onClick={addCategory}
              className="bg-blue-600 text-white px-3 rounded-r"
            >
              Add
            </button>
          </div>
        )}
      </div>

      {/* Main section */}
      <div className="flex-1 p-6 bg-white">
        <div className="flex items-center mb-4">
          <input
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Try typing 'Pay utilities bill by Friday 6pm'"
            className="border border-gray-300 rounded px-4 py-2 flex-1 mr-2"
          />
          <button
            onClick={addTask}
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            <Plus size={16} />
          </button>
        </div>

        {/* Active tasks */}
        <h3 className="font-semibold text-lg mb-2">Tasks</h3>
        {filteredTasks
          .filter((task) => !task.completed)
          .map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-3 border rounded mb-2"
            >
              <div
                className="flex items-center cursor-pointer"
               
              >
                <input
                //  onChange={() => toggleComplete(task.id)}
                  type="checkbox"
                  checked={task.completed}
                //   readOnly
                  className="mr-3"
                />
                <span className={task.completed ? "line-through" : ""}>
                  {task.text}
                </span>
              </div>
              <div className="flex space-x-3">
                <Star
                  size={16}
                  className={`cursor-pointer ${
                    task.important ? "text-yellow-500" : "text-gray-400"
                  }`}
                //   onClick={() => toggleImportant(task.id)}
                />
                <Pencil
                  size={16}
                  className="cursor-pointer text-gray-600"
                //   onClick={() => startEdit(task)}
                />
                <Trash2
                  size={16}
                  className="cursor-pointer text-red-500"
                //   onClick={() => deleteTask(task.id)}
                />
              </div>
            </div>
          ))}

        {/* Completed tasks */}
        <h3 className="font-semibold text-lg mt-6 mb-2">Completed 
            <span className="px-2">{filteredTasks.filter((task)=>task.completed === true).length}</span></h3>
        {filteredTasks
          .filter((task) => task.completed)
          .map((task) => (
            <div       
              key={task.id}
              className="flex items-center justify-between p-3 border rounded mb-2 bg-gray-100"
            >
              <div className="flex items-center cursor-pointer">
                <input
                    // onChange={() => toggleComplete(task.id)}    
                  type="checkbox"
                  checked={task.completed}
                  readOnly
                  className="mr-3"
                />
                <span className="line-through">{task.text}</span>
              </div>
              <div className="flex space-x-3">
                <Star
                  size={16}
                  className={`cursor-pointer ${
                    task.important ? "text-yellow-500" : "text-gray-400"
                  }`}
                //   onClick={() => toggleImportant(task.id)}
                />
                <Pencil
                  size={16}
                  className="cursor-pointer text-gray-600"
                //   onClick={() => startEdit(task)}
                />
                <Trash2
                  size={16}
                  className="cursor-pointer text-red-500"
                //   onClick={() => deleteTask(task.id)}
                />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
