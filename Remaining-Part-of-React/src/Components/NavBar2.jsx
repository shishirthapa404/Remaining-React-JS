import { useNavigate } from "react-router-dom";

const NavBar2 = () => {
  let navigate = useNavigate();
  return (
    <div className="h-18 flex w-full items-center justify-center gap-10 bg-cyan-800">
      <button
        onClick={() => {
          navigate("/");
        }}
        className="bg-amber-700 py-2 px-5 rounded cursor-pointer active:scale-95 h-10   "
      >
        Return to HOME Page
      </button>

      <button
        onClick={() => navigate(-1)}
        className="bg-amber-700 py-2 px-5 rounded cursor-pointer active:scale-95 h-10   "
      >
        Back
      </button>

      <button
        onClick={() => navigate(+1)}
        className="bg-amber-700 py-2 px-5 rounded cursor-pointer active:scale-95 h-10   "
      >
        Next
      </button>
    </div>
  );
};

export default NavBar2;
