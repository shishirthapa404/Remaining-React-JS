import axios from 'axios'
import { useEffect, useState } from 'react'

const App = () => {

  const [photos, setPhotos] = useState([])
  const [index, setindex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=50`)
    console.log("Data Aiisakyoo Hai Ta..");
    setPhotos(response.data)
    console.log(response.data)
  };

  useEffect(()=>{
    getData()
  }, [index])

  let printUserData = <h3 className='font-bold text-2xl'>Data Loading...</h3>

  if(photos.length>0){
    printUserData = photos.map((elem, idx)=>{
      return (
        <div key={idx}>
          <a href={elem.url} target='_blank'>
            <div className='h-50 w-50 bg-gray-600 rounded-xl overflow-hidden'>
              <img className='h-full w-full object-center object-cover rounded' src={elem.download_url} alt={elem.url} />
            </div>
          </a>
          <h2 className='font-medium text-lg'>{elem.author}</h2>  
        </div>
      )
    })
  }

  return (
    <div className="bg-black h-screen w-screen text-white p-5 overflow-auto scroll-smooth">
      {/* <h1 className='fixed top-0 bg-black text-2xl font-bold'>{index}</h1> */}
      <div className='flex flex-wrap gap-5 p-5 justify-center items-center'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-5 gap-7 fixed bottom-0 w-full'>
        <button 
          className='bg-amber-400 text-xl font-medium cursor-pointer active:scale-90 text-black rounded px-6 py-2'
          onClick={()=>{
            if(index>1){
              setindex(index-1)
              setPhotos([])
            }
            console.log("Prev Button Clicked")
          }}
          >Prev</button>
        <h3 className='font-bold'>{index}/10</h3>
        <button 
          className='bg-amber-400 text-xl font-medium cursor-pointer active:scale-90 text-black rounded px-6 py-2'
          onClick={()=>{
            if(index<10){
              setindex(index+1)
              setPhotos([])
            }
            console.log("Next Button Clicked")
          }}
        >Next</button>
      </div>
    </div>
  );
};

export default App;
