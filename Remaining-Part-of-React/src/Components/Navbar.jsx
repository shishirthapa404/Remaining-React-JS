import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className='bg-cyan-900 h-20 shrink-0 w-full flex items-center justify-between px-10'>
        <h3 className='font-bold'>Shishir Thapa</h3>

        <div className='flex gap-15 text-xl font-medium'>
          <Link to='/' className="inline-block underline hover:scale-110 transition-transform duration-300 ease-in-out">Home</Link>

          <Link to='/about' className="inline-block underline hover:scale-110 transition-transform duration-300 ease-in-out">About</Link>

          <Link to='/contact' className="inline-block underline  hover:scale-110 transition-transform duration-300 ease-in-out">Contact</Link>

          <Link to='/product' className="inline-block underline  hover:scale-110 transition-transform duration-300 ease-in-out">Product</Link>

          <Link to='/course' className="inline-block underline  hover:scale-110 transition-transform duration-300 ease-in-out">Courses</Link>
        </div>
    </nav>
  )
}

export default Navbar