
const Navbar = (props) => {
    console.log(props)
  return (
    <div>
        <button
            onClick={()=>{
                props.setTheme('Dark')
            }} 
            className="bg-amber-600 rounded px-3 py-2 mt-5">Change Theme</button>
    </div>
  )
}

export default Navbar