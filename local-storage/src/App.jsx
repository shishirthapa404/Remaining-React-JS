
const App = () => {
  
  const getData = async ()=>{
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const data = await response.json();
    console.log(data)

  }
  
  return (
    <div className="bg-gray-700 h-screen w-screen">
      <button onClick={getData} className="bg-amber-500 p-3 rounded-2xl">Get Data</button>
    </div>
  )
}

export default App