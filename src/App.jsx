import React, { useEffect, useState } from 'react'
import TaskForm from './Components/TaskForm'
import TaskList from './Components/TaskList'
import ProgressTracker from './Components/ProgressTracker'
import './Style.css'

export default function App() {


  const[tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
  }); // Load saved tasks before first render
  

  // This will restore your saved tasks when page reloads.
useEffect(() => {  // Automatically save tasks whenever they change
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);


  const addTask = (task) => {
    setTasks([...tasks,task]) // from taskform.jsx data will come and from here passed to settask to display
  }


 const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_,i)=> i != index)) // _ = deleted, i = not deleted task

  }


  const clearTasks = () => {
    setTasks([]);
  }


  return (
  <div className="app-wrapper">
    <div className="card">

      <header>
        <h1>YourList</h1>
        <p><i>Make your list buddy</i></p>
      </header>

      <TaskForm addTask={addTask} />

      <TaskList 
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <ProgressTracker tasks={tasks} />

      {tasks.length > 0 && (
        <button className='clear-btn' onClick={clearTasks}>
          clear all Tasks
        </button>
      )}

    </div>
  </div>
);
}
