import React from 'react'
import { Link } from 'react-router-dom'

const Notfound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 text-center px-4">
      {/* Big 404 */}
      <h1 className="text-8xl font-bold text-gray-800 dark:text-gray-200">404</h1>

      {/* Message */}
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
        Oops! The page you’re looking for doesn’t exist.
      </p>

      {/* Back Button */}
      <Link
        to="/"
        className="mt-6 inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
      >
        Go Back Home
      </Link>
    </div>
  )
}

export default Notfound
