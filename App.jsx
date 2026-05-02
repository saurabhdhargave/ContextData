

import React from 'react'
import { College } from './College'
import { SubjectContext } from './ContextData'
import { useState } from 'react'


export default function App() {
  const [subject, setSubject] = useState('')
  return (
    <div style={{ backgroundColor: "yellow", padding: "10px" }}>
      <SubjectContext.Provider value={subject}>
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="Select Subject">Select Subject</option>
          <option value="Maths">Maths</option>
          <option value="English">English</option>
          <option value="Science">Science</option>
          <option value="History">History</option>
        </select>
        <button onClick={() => setSubject('')}>Clear</button>
        <h3>Context API</h3>
        <College />
      </SubjectContext.Provider>
    </div>
  )
}
