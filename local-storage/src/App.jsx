
import { useState } from 'react'
import axios from 'axios'

const App = () => {

  const [Data, setData] = useState([])

  const getData = async () => {
    const response = await axios.get(
      'https://jsonplaceholder.typicode.com/photos'
    )

    setData(response.data)
    console.log(response.data)
  }

  return (
    <div>
      <button
        onClick={getData}
        className="bg-gray-700 p-2 rounded-2xl m-10"
      >
        Click Me
      </button>

      {Data.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <img src={item.thumbnailUrl} alt={item.title} />
        </div>
      ))}
    </div>
  )
}

export default App
