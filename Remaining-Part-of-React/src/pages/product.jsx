
import { Link, Outlet } from "react-router-dom"

const Product = () => {
  return (
    <div className="flex flex-col items-center">
    
      <div className="flex gap-10 pt-5">
        <Link
          to="/product/men"
          className="font-bold inline-block underline hover:scale-110 transition-transform duration-300 ease-in-out"
        >
          Men's Collection
        </Link>

        <Link
          to="/product/woman"
          className="font-bold inline-block underline hover:scale-110 transition-transform duration-300 ease-in-out"
        >
          Women's Collection
        </Link>
      </div>

      <Outlet />
    </div>
  )
}

export default Product
