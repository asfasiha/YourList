import { useState } from 'react'

export default function TaskForm({addTask})  { // here we collect addtask from app.jsx
    let[task, setTask]=useState(""); // intially nothing will be there
    let[priority, setPriority]=useState("Medium"); // intially will be in medium
    let[category, setCategory]=useState("General");

    const handlesubmit = (e) => {
      e.preventDefault();
      addTask({text:task, priority, category, completed:false})  // in this format it will print and pass it as argument will be collected in the app.jsx in task variable and in app.jsx is added or defined
      // Reset State to medium and general
      setTask("");
      setPriority("Medium");
      setCategory("General");
    }


  return (
    <div>
      <form className='task-form' onSubmit={handlesubmit}> {/* upon submit data handlesubmit will get active  */}
        <div id='inp'>
            <input type='text' placeholder='Enter the List' value={task} onChange={(e) =>setTask(e.target.value)}/> {/*after setTask is used everytime it update char by char  */}
            <span> <button type='submit'>Add list</button></span>
        </div>
        <div id='btns'>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value='high'>High</option>
                <option value='medium'>Medium</option>
                <option value='low'>Low</option>
            </select>

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value='general'>General</option>
                <option vlaue='work'>Work</option>
                <option value='personal'>Personal</option>
            </select>
        </div>
      </form>
    </div>
  )
}
