
import { useState } from 'react'

const App = () => {
  const [num, setNum] = useState([10, 20, 30])

  const changeNum = ()=>{
    let newNum = [...num]
    newNum.push(999)
    setNum(newNum)
  }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={changeNum} className='bg-gray-500'>Change Num</button>
    </div>
    
  )
}

export default App