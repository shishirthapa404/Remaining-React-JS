import Nav1 from "./Components/Nav1"
import { useState } from "react"

function App() {

  const [theme, setTheme] = useState('Light')
  return (
    <div>
      <Nav1 theme={theme} setTheme={setTheme}>
      </Nav1>
    </div>
  )
}

export default App
