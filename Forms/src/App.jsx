import { useState } from 'react'
import './App.css'

const App = () => {

  const [title, setTitle] = useState("")

  const submitForm = (e)=>{
    e.preventDefault()
    console.log(title)
    console.log("Form submitted successfully")
    setTitle("")
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitForm(e)
      }}>
        <input type="text" placeholder="Enter Your Name" 
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}

        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App