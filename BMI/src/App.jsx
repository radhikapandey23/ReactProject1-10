import React from 'react'
import './App.css'
import { useState } from 'react'

const App = () => {
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [bmi, setBmi] = useState("")
  const [status, setStatus] = useState("")

  const calculateBmi = () => {
    if (!weight || !height) {
      alert("Please enter weight and heigth")
      return
    }

    const h = height / 100
    const result = (
      weight / (h * h)
    ).toFixed(2)

    setBmi(result)

    if (result < 18.5) {
      setStatus("UnderWeight")
    } else if (result < 25) {
      setStatus("Normal Weight")
    } else if (result < 30) {
      setStatus("OverWeight")
    } else {
      setStatus("Obese")
    }
  }
  return (
    <div className='container'>
      <div className='card'>
        <h1>BMI Calculate</h1>

        <input
          type="number"
          placeholder='Weight (kg)'
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <input
          type="number"
          value={height}
          placeholder='Height (cm)'
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <button onClick={calculateBmi}>Calculate Bmi</button>

        {bmi && (
          <>
            <h2>{bmi}</h2>
            <h3>{status}</h3>
          </>
        )}

      </div>
    </div>
  )
}

export default App