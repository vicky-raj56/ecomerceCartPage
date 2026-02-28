import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="text-center">
        {/* 404 Number */}
        <h1 className="text-9xl font-extrabold text-gray-800 tracking-widest">
          404
        </h1>

        {/* Subtitle */}
        {/* <div className="bg-indigo-500 px-4 py-2 text-sm rounded rotate-12 absolute">
          Page Not Found
        </div> */}

        {/* Description */}
        <p className="mt-6 text-gray-600 text-lg">
          Oops! The page you're looking for doesn’t exist.
        </p>

        {/* Back Home Button */}
        <Link
          to="/"
          className="mt-8 inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-indigo-700 transition duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

export default PageNotFound;
