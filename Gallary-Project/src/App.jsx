
import axios from 'axios'
import { useEffect, useRef, useState } from 'react'

const App = () => {

  const [photos, setPhotos] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Cache previously fetched pages
  const cache = useRef(new Map())

  const totalPages = 10

  useEffect(() => {

    const controller = new AbortController()
    let active = true

    const getData = async () => {

      // Check cache first
      if (cache.current.has(index)) {
        setPhotos(cache.current.get(index))
        setLoading(false)
        setError('')
        return
      }

      try {
        setLoading(true)
        setError('')

        const response = await axios.get(
          `https://picsum.photos/v2/list?page=${index}&limit=50`,
          { signal: controller.signal }
        )

        if (!active) return

        // Save data in cache
        cache.current.set(index, response.data)

        setPhotos(response.data)

      } catch (err) {

        if (!axios.isCancel(err) && active) {
          setError('Something went wrong! Please try again.')
        }

      } finally {

        if (active) {
          setLoading(false)
        }

      }
    }

    getData()

    return () => {
      active = false
      controller.abort()
    }

  }, [index])


  return (

    <div className="bg-black h-screen w-screen text-white overflow-auto scroll-smooth">

      {/* Gallery Header */}
      <header className="sticky top-0 z-40 bg-black p-5 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          My Gallery
        </h1>

        <h2 className="text-lg font-semibold text-amber-400">
          {index} / {totalPages}
        </h2>

      </header>


      {/* Gallery Content */}
      <main className="flex flex-wrap gap-5 p-5 pb-32 justify-center">

        {photos.map((elem, idx) => (

          <div
            key={elem.id}
            className="w-50 group"
          >

            <a
              href={elem.url}
              target="_blank"
              rel="noreferrer"
            >

              <div className="h-50 w-50 bg-gray-800 rounded-xl overflow-hidden">

                <img
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  src={`https://picsum.photos/id/${elem.id}/400/400`}
                  alt={`Photo by ${elem.author}`}
                  loading={idx < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                />

              </div>

            </a>

            <h2 className="font-medium text-lg mt-2 truncate">
              {elem.author}
            </h2>

          </div>

        ))}


        {/* Loading */}
        {loading && (

          <div className="w-full flex justify-center p-5">
            <h2 className="text-amber-400 text-xl font-bold animate-pulse">
              Loading Images...
            </h2>
          </div>

        )}


        {/* Error */}
        {error && (

          <div className="w-full flex flex-col items-center gap-3 p-5">
            <p className="text-red-400 font-semibold">{error}</p>

            <button
              onClick={() => {
                cache.current.delete(index)
                setIndex(prev => prev)
            }}
              className="bg-amber-400 text-black px-5 py-2 rounded-lg"
            >
              Retry
            </button>
          </div>

        )}

      </main>


      {/* Fixed Pagination */}
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full bg-black/95 backdrop-blur-md flex justify-center items-center gap-7 p-5 z-50">

        <button
          disabled={index === 1}
          onClick={() => setIndex(prev => Math.max(1, prev - 1))}
          className="bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-black text-lg font-semibold rounded-lg px-6 py-2 active:scale-90 transition"
        >
          Prev
        </button>

        <span className="font-bold text-lg">
          {index} / {totalPages}
        </span>

        <button
          disabled={index === totalPages}
          onClick={() => setIndex(prev => Math.min(totalPages, prev + 1))}
          className="bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-black text-lg font-semibold rounded-lg px-6 py-2 active:scale-90 transition"
        >
          Next
        </button>

      </footer>

    </div>

  )
}

export default App
