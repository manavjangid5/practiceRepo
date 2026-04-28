import { useState, useForm } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState("")
  const [formData, setFormData] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault()

    setFormData(prev => [...prev, name])
    setName("")
  }
  return (
    <>
      <form onSubmit={handleSubmit}> 
        <label>Name:</label>
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <h3>
        Submitted Names: 
          <ol>
            {
              formData.map((name,index)=> <li key={index}>{name}</li>)
            }
          </ol>
      </h3>
    </>
  )
}

export default App
