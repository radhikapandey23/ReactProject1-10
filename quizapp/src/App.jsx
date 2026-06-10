import React, { useState } from 'react'
import './App.css'
const App = () => {
  const questions = [
    {
      question: "What is React?",
      options: ["Library", "Framework", "Database", "Language"],
      answer: "Library",
    },
    {
      question: "Which hook is used for state?",
      options: ["useRef", "useState", "useEffect", "useMemo"],
      answer: "useState",
    },
    {
      question: "Which company developed React?",
      options: ["Google", "Microsoft", "Facebook", "Amazon"],
      answer: "Facebook",
    },
    {
      question: "What is JSX?",
      options: [
        "Java Syntax Extension",
        "JavaScript XML",
        "Java Source XML",
        "JSON XML"
      ],
      answer: "JavaScript XML",
    },
    {
      question: "Which hook is used for side effects?",
      options: ["useState", "useEffect", "useRef", "useContext"],
      answer: "useEffect",
    },
    {
      question: "Which method is used to render lists in React?",
      options: ["filter()", "forEach()", "map()", "reduce()"],
      answer: "map()",
    },
    {
      question: "What is the virtual DOM?",
      options: [
        "A copy of the real DOM",
        "A database",
        "A browser",
        "A CSS library"
      ],
      answer: "A copy of the real DOM",
    },
    {
      question: "Which hook is used to access DOM elements?",
      options: ["useState", "useMemo", "useRef", "useEffect"],
      answer: "useRef",
    },
    {
      question: "Which symbol is used to pass props?",
      options: ["()", "[]", "{}", "<>"],
      answer: "{}",
    },
    {
      question: "What is Node.js?",
      options: [
        "Frontend Framework",
        "JavaScript Runtime",
        "Database",
        "CSS Library"
      ],
      answer: "JavaScript Runtime",
    },
    {
      question: "Which database is commonly used with MERN?",
      options: ["MySQL", "Oracle", "MongoDB", "PostgreSQL"],
      answer: "MongoDB",
    },
    {
      question: "Which method is used to update state?",
      options: [
        "changeState()",
        "updateState()",
        "setState()",
        "modifyState()"
      ],
      answer: "setState()",
    }
  ];
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  const checkAnswer = (option) => {
    if (option == questions[current].answer) {
      setScore(score + 1)
    }
    const next = current + 1

    if (next < questions.length) {
      setCurrent(next)
    } else {
      setShowResult(true)
    }
  }
  return (
    <div className='container'>
      {showResult ? (
        <div className='result'>
          <h1>Quiz Completed 🎉</h1>
          <h2>
            Score: {score} / {questions.length}
          </h2>

        </div>
      ) :
        (
          <div className='quiz-box'>
            <h2>Question : {current + 1} / {questions.length}</h2>
            <h3>{questions[current].question}</h3>

            {questions[current].options.map((option, index) => {
              return (
                <button
                  key={index}
                  onClick={() => checkAnswer(option)}
                >{option}</button>
              )
            })}
          </div>
        )
      }

    </div>
  )

}

export default App