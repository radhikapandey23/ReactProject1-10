import React from 'react'
import { useState } from 'react'
import './App.css'

const App = () => {
  const [count, setCount] = useState(0)
  return (
    <div className='main'>
      <div className='container'>
        <h1>Counter App</h1>
        <h1>{count}</h1>
        <button className='btn inc' onClick={() => setCount(count + 1)}>+</button>
        <button className='btn reset' onClick={() => setCount(0)} disabled={count == 0}>Reset</button>
        <button className='btn dec' onClick={() => { if (count > 0) setCount(count - 1) }}>-</button>
      </div>
    </div>
  )
}

export default App