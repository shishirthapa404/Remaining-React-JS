import { useState } from "react"
import Navbar from "./Components/Navbar"
const App = () => {

  const  [Theme, setTheme] = useState('Light')
  return (
    <div>
      <h1 className="text-2xl">Theme is {Theme}</h1>
      <Navbar theme = {Theme} setTheme = {setTheme}/>
    </div>
  )
}

export default App