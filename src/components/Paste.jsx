import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";

const Paste = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate()  


  useEffect(() => {
    let storedData = JSON.parse(localStorage.getItem("paste")) || [];
    setData([...storedData].reverse());
    console.log(storedData);
  }, []);

  

  function handleDelete(id){
    let updated = data.filter((item)=> item._id !== id)
    console.log(updated)
    setData(updated)
    localStorage.setItem('paste' ,JSON.stringify(updated))
    toast("Paste Deleted")
  }


  function handleEdit(id){
    navigate(`edit/${id}`)

  }

  function handleView(id){
    navigate(`${id}`)
  }

  return (
    <>
     <h1 className="text-2xl font-bold m-6"> All Pastes </h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
     {data.length > 0 ? (
  data.map((item) => (
    <div
      key={item._id}
      className="bg-white dark:bg-gray-800 text-left rounded-2xl shadow-md hover:shadow-lg transition duration-300 p-6 border border-gray-200 dark:border-gray-700 flex flex-col justify-between h-64"
    >
      <div>
        {/* Title Section */}
        <h3 className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1">
          Title
        </h3>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {item.title || "Untitled"}
        </h1>

        {/* Content Section */}
        <h3 className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1">
          Content
        </h3>
        <p className="text-gray-700 line-clamp-3 dark:text-gray-300 text-left whitespace-pre-wrap leading-relaxed">
          {item.content || "No content available..."}
        </p>
      </div>

      {/* Buttons Section */}
      <div className="mt-4 flex gap-3 justify-end">
        <button
          className="px-3 py-1 rounded-lg bg-green-700 hover:bg-green-800 text-white text-sm transition"
          onClick={() => handleView(item._id)}
        >
          Read More
        </button>
        <button
          className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm transition"
          onClick={() => handleEdit(item._id)}
        >
          Edit
        </button>
        <button
          className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm transition"
          onClick={() => handleDelete(item._id)}
        >
          Delete
        </button>
      </div>
    </div>
  ))
) : (
  <p className="text-gray-600 dark:text-gray-400">No Paste Available</p>
)}

</div>


    </>
  );
};

export default Paste;
