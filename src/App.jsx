import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  const handleInput = (e) => {
    setNewTask(e.target.value)
  }
  const addTask = () => {
    if (newTask.trim() !== "") {
      setTasks(prev => [...prev, newTask])
      setNewTask('')
    }
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((e, i) => i !== index))
  }



  return (
    <>
      <h1>ToDo</h1>
      <input type="text" onChange={handleInput} value={newTask} />
      <button className="add" onClick={addTask}>Add</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <div className="tasks">{task}</div>
            <button className="delete" onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>

    </>
  )
}

export default App
