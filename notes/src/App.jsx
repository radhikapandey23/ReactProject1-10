import React, { useRef, useState } from 'react'
import './App.css'

const App = () => {
  const subjectRef = useRef()
  const noteRef = useRef()

  const [notes, setNotes] = useState([])
  const [editIndex, setEditIndex] = useState(-1)

  const saveNote = () => {
    const subject = subjectRef.current.value.trim();
    const note = noteRef.current.value.trim();

    if (!subject || !note) {
      alert("Please enter all fields")
      return
    }
    const data = {
      subject,
      note
    }
    if (editIndex == -1) {
      setNotes([...notes, data])
    } else {
      const copy = [...notes]
      copy[editIndex] = data
      setNotes(copy)
      setEditIndex(-1)
    }
    subjectRef.current.value = ""
    noteRef.current.value = ""

  }
  const deleteNote = (index) => {
    // alert("ecfg")
    const filter = notes.filter((item, id) =>
      id !== index
    )
    setNotes(filter)
  }

  const editNote = (index) => {
    subjectRef.current.value = notes[index].subject
    noteRef.current.value = notes[index].note

    setEditIndex(index)
  }

  return (
    <div className='container'>
      <input
        type="text"
        placeholder='Enter Subject'
        ref={subjectRef}

      />

      <textarea type="text"
        placeholder='Write Your Note '
        ref={noteRef}
      ></textarea>

      <button onClick={saveNote}>
        {editIndex === -1 ? "Add Note" : "Edit Note"}
      </button>

      <div className='notes-container'>
        {notes.map((item, index) => {
          return (
            <div className='card' key={index}>
              <h3>{item.subject}</h3>
              <p>{item.note}</p>

              <div className='btn-group'>
                <button onClick={() => editNote(index)}>Edit</button>
                <button onClick={() => deleteNote(index)}>Delete</button>
              </div>
            </div>


          )
        })}
      </div>
    </div>


  )
}

export default App