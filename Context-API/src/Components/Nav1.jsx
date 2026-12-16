import { useContext } from "react"
import Nav2 from "./Nav2"
import { ThemeDataContext } from "../Context/ThemeContext"


const Nav1 = (props) => {
  const data = useContext(ThemeDataContext)
  console.log(data)
  return (
    <div className="bg-blue-500 h-23 flex justify-between items-center px-20 gap-20">
      <h1 className="text-xl font-bold">{data}</h1>
      <Nav2 theme={props.theme}/>
    </div>
  )
}

export default Nav1