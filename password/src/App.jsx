import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(0)
  const generatePassword = () => {
    let char = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstyuvwxyz'
    char += "0123456789"
    char += "@#$%&*?"

    let pass = ""
    for (var i = 0; i < length; i++) {
      var randomIndex = Math.floor(
        Math.random() * char.length
      )
      pass += char[randomIndex]
    }
    setPassword(pass)
  }

  const copyPassword = () => {
    navigator.clipboard.writeText(password)
    alert("Password Copied")
  }
  return (
    <>
      <div className='container'>
        <div className='card'>
          <h1>Password Generator</h1>
          <input type="text" value={password} readOnly placeholder='Generated password' />

          <label>Length:{length}</label>
          <input type="range"
            min="4"
            max="20"
            value={length}
            onChange={(e) => setLength(e.target.value)} />

          <button onClick={generatePassword}>Generate Password</button>
          <button onClick={copyPassword}>Copy Password</button>
        </div>
      </div>
    </>
  )
}
export default App;