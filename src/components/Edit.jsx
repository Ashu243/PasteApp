import React, { use, useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'

import toast, { Toaster } from 'react-hot-toast';

const Edit = () => {

    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [data, setData] = useState([])
    const { id } = useParams()

    const navigate = useNavigate()


    
    useEffect(() => {
        let stored = JSON.parse(localStorage.getItem('paste'))
        let updated = stored.find((item) => item._id == id)
        
        if(updated){
            setContent(updated.content || "")
            setTitle(updated.title || "")
            setData(updated)
            
        }
    }, [id])


    function handleClick(e) {
        e.preventDefault()
        let stored = JSON.parse(localStorage.getItem('paste'))

        let updatedArr = stored.map((item) => 
        item._id == id ? {...item, title, content} : item
        )

        localStorage.setItem('paste', JSON.stringify(updatedArr))
        toast('Paste Updated')
        navigate('/paste')
    }



    return (
        <div className="mt-8 h-[80vh]">
            <h3 className="text-2xl m-10">Welcome to the code paster!</h3>

            <form className="flex flex-col items-center gap-4">
                <input
                    className="border-2 border-gray-400 p-3 w-[80%] rounded"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter Title"
                />

                <textarea
                    className="border-2 border-gray-400 p-3 w-[80%] rounded-[7px]"
                    placeholder="Enter Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={10}
                ></textarea>

                <button
                    onClick={handleClick}
                    className="border-2 hover:bg-gray-800 cursor-pointer border-gray-400 p-3 w-[80%] rounded-[7px]"
                >
                    Update Paste
                </button>
            </form>
        </div>
    );
}

export default Edit
