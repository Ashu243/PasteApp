import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const ViewPaste = () => {
  const [data, setData] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    let stored = JSON.parse(localStorage.getItem("paste")) || [];
    let existing = stored.find((item) => item._id === id);
    setData(existing || null);
  }, [id]);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Paste not found!
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-left bg-gray-50 dark:bg-[#242424] p-6">
       <div className="m-8 text-center">
          <Link
            to="/paste"
            className="inline-block px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
          >
            ← Back to All Pastes
          </Link>
        </div>
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8">
        {/* Title Section */}
        <h3 className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
          Title
        </h3>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          {data.title || "Untitled"}
        </h1>

        {/* Content Section */}
        <h3 className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
          Content
        </h3>
        <p className="text-gray-700 text-left dark:text-gray-300 whitespace-pre-wrap leading-relaxed text-lg">
          {data.content || "No content available..."}
        </p>

        {/* Back Button */}
       
      </div>
    </div>
  );
};

export default ViewPaste;
