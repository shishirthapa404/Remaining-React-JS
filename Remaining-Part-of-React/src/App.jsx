
import Home from './pages/home.jsx'
import Contact from './pages/contact.jsx'
import About from './pages/about.jsx'
import { Route, Routes } from "react-router-dom"
import Navbar from './Components/Navbar.jsx'
import Product from './pages/product.jsx'

const App = () => {
  return (
    <div className='bg-black h-screen w-screen text-white flex flex-col'>

      {/* Navbar */}
      <Navbar/>

      {/* Pages - Remaining Height */}
      <main className='flex-1 min-h-0 w-full overflow-y-auto flex justify-center items-center'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
        </Routes>
      </main>

    </div>
  )
}

export default App
