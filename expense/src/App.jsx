import React, { useRef, useState } from 'react'
import './App.css'

const App = () => {
  const titleRef = useRef()
  const amountRef = useRef()
  const categoryRef = useRef()
  const dateRef = useRef();

  const [expenses, setExpense] = useState([])
  const [editIndex, setEditIndex] = useState(-1)

  const saveExpense = () => {
    const title = titleRef.current.value;
    const amount = amountRef.current.value;
    const category = categoryRef.current.value;
    const date = dateRef.current.value;

    if (!title || !amount || !date) {
      alert("Please enter all Fields")
      return
    }
    const expense = {
      title,
      amount: Number(amount),
      category,
      date
    }

    if (editIndex == -1) {
      setExpense([...expenses, expense])
    } else {
      const copy = [...expenses]
      copy[editIndex] = expense
      setExpense(copy)
      setEditIndex(-1)
    }

    titleRef.current.value = ""
    amountRef.current.value = ""
    categoryRef.current.value = "Food"
    dateRef.current.value = ""
  }
  const total = expenses.reduce((sum, item) => {
    return sum + item.amount
  }, 0)

  const deleteExpense = (index) => {
    const filter = expenses.filter((_, id) => id !== index)
    setExpense(filter)
  }
  const editExpense = (index) => {
    titleRef.current.value = expenses[index].title
    amountRef.current.value = expenses[index].amount
    categoryRef.current.value = expenses[index].category
    dateRef.current.value = expenses[index].date

    setEditIndex(index)
  }
  return (
    <div className='container'>
      <h1>Expense Tracker</h1>

      <div className='form'>
        <input
          type="text"
          ref={titleRef}
          placeholder='Enter Title'
        />

        <input
          type="number"
          ref={amountRef}
          placeholder='Enter Amount'
        />

        <select ref={categoryRef}>
          <option>Food</option>
          <option>Travle</option>
          <option>Bills</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>

        <input type="date" ref={dateRef} />

        <button onClick={saveExpense}
        >{editIndex == -1 ? "Add Expense" : "Edit Expense"}</button>
      </div>

      <div className='total-card'>
        <h2>Total : {total}</h2>
      </div>

      <table>
        <thead>
          <tr>
            <td>Title</td>
            <td>Amount</td>
            <td>Category</td>
            <td>Date</td>
            <td>Action</td>
          </tr>
        </thead>

        <tbody>
          {expenses.map((item, index) => {
            return (
              <tr>
                <td>{item.title}</td>
                <td>{item.amount}</td>
                <td>{item.category}</td>
                <td>{item.date}</td>
                <td>
                  <button className='edit-btn' onClick={() => editExpense(index)}>Edit</button>
                  <button className='delete-btn' onClick={() => deleteExpense(index)}>Delete</button>
                </td>



              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default App