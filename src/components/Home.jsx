import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';

const Home = () => {

    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [paste, setPaste] = useState([])
    const [searchParams, setSearchParams] = useSearchParams()

    const pasteId = searchParams.get("pasteID");

    useEffect(() => {
        let stored = JSON.parse(localStorage.getItem('paste')) || []
        setPaste(stored)
    }, [])
    
       
    


    function handleClick(e){
        e.preventDefault()

     
            // create a new paste

            let newPaste = {
                title,
                content,
                _id : Date.now().toString(36)
            }
            const newData = [...paste, newPaste]
            setPaste(newData)
            localStorage.setItem('paste', JSON.stringify(newData))
            console.log("Paste Created", newPaste)
            toast('Paste Created Successfully.')

        
        setTitle('')
        setContent('')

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
                    {pasteId ? "Update Paste" : "Create Paste"}
                </button>
            </form>
        </div>
    );
};

export default Home;
