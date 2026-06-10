import React, { useRef, useState } from 'react'
import './App.css'

const App = () => {
  const taskData = useRef()
  const [task, setTask] = useState([])
  const [editIndex, setEditIndex] = useState(-1)


  //  add task
  const addTask = () => {
    const newTask = taskData.current.value.trim()

    if (!newTask) return
    if (editIndex == -1) {
      setTask([...task, newTask])
    } else {
      let copy = [...task]
      copy[editIndex] = newTask
      setTask(copy)
      setEditIndex(-1)
    }

    taskData.current.value = ""
  }
  // delete task
  const deleteTask = (current) => {
    const filter = task.filter((item) => {
      return item !== current
    })
    setTask(filter)
  }


  // update task
  const updateTask = (item, index) => {
    taskData.current.value = item
    setEditIndex(index)

  }


  return (
    <div className='container'>
      <input className='task-input' ref={taskData} type="text" placeholder="Add a task" />
      <button className='add-button' onClick={addTask}>Add Task</button>
      <ul>
        {task.map((item, index) => {
          return (
            <div className='task-item' key={index}>
              <li>{item}</li>
              <div className='btn'>
                <button className='edit-button' onClick={() => updateTask(item, index)}>Edit</button>
                <button className='delete-button' onClick={() => deleteTask(item)}>Delete</button>
              </div>

            </div>

          )
        })}
      </ul>
    </div>
  )
}

export default App