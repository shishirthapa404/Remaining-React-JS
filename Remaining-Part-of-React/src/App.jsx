import Navbar from './Components/Navbar.jsx'
import Footer from './Components/Footer.jsx'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home.jsx'
import About from './pages/about.jsx'
import Product from './pages/product.jsx'
import Contact from './pages/contact.jsx'
import NotFound from './pages/NotFound.jsx'
import MenCollection from './pages/men.jsx'
import WomenCollection from './pages/women.jsx'
import Course from './pages/courses.jsx'
import CourseDetail from './pages/courseDetail.jsx'
import NavBar2 from './Components/NavBar2.jsx'


const App = () => {
  return (
    <div className='bg-black h-screen w-screen text-white flex flex-col justify-between'>

      {/* Navbar */}
      <Navbar/>

      {/* Body */}
      <div className='flex-1 min-h-0 bg-gray-800 flex justify-center pt-5'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/course' element={<Course/>}/>
          <Route path='/product' element={<Product/>}>
            <Route path='men' element={<MenCollection/>}/>
            <Route path='woman' element={<WomenCollection/>}/>
          </Route>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/course/:courseID' element={<CourseDetail/>}/>
          <Route path='*' element={<NotFound/>}/>
        </Routes>
      </div>

      {/* Navbar2 */}
      <NavBar2/>

      {/* Footer */}
      <Footer/>

    </div>
  )
}

export default App
