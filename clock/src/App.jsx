import React from 'react'
import { useState } from 'react';
import './App.css'

const App = () => {
  const [time, setTime] = useState(new Date())

  const res = setInterval(() => {
    setTime(new Date())
  }, 1000)
  clearInterval(res)
  return (
    <>
      <div className='clock-container'>
        <h1>Digital Clock</h1>
        <h2>{time.toLocaleTimeString()}</h2>
      </div>
    </>
  )
}
export default App;