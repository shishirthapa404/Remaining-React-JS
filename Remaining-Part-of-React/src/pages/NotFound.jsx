
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 px-5 text-center">

      <h1 className="text-8xl font-extrabold tracking-tight text-indigo-600">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-gray-500">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="mt-7 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
      >
        Back to Home
      </Link>

    </div>
  );
};

export default NotFound;
