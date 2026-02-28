import React from 'react'
import { useState } from 'react'
import { useEffect } from "react";
import { Delete } from 'lucide-react'
const Form = () => {
    const [title, settitle] = useState('')
    const [details, setdetails] = useState('')
    const [task, settask] = useState(() => {
        const savedNotes = localStorage.getItem("saved");
        return savedNotes? JSON.parse(savedNotes) : []
    });
    
    useEffect(() => {
      localStorage.setItem("saved",JSON.stringify(task))
    }, [task])
    

    const formHandler = (e) => {


        e.preventDefault();
        let taskCopy = [...task];
        taskCopy.push({ title, details })
        settask(taskCopy)
        settitle('');
        setdetails('');

    }



    const deleteNote = (item) => {
        const taskArr = [...task];
        const newArr = taskArr.filter(e => e !== item)  //Filter
        // const newArr = taskArr.splice(index,1)
        settask(newArr)
    }

    return (
        <div className='w-full px-5 py-5 lg:flex lg:gap-20 lg:h-full'>
            <form className='flex flex-col gap-10 w-full h-70 lg:w-1/2 lg:h-full' onSubmit={(e) => {
                formHandler(e);

            }}>
                <input className='border-3 border-amber-300 text-white h-15 text-lg' type="text" name="" id="" placeholder='Enter Note Title'
                    value={title} onChange={(e) => {
                        settitle(e.target.value);
                    }} required />
                <textarea className='border-3 border-amber-300 text-white text-lg' name="" id="" placeholder="Enter note" cols={10} rows={10}
                    value={details} onChange={(e) => {
                        setdetails(e.target.value)
                    }}></textarea>
                <button className='bg-amber-300 hover:bg-blue-900 hover:text-white flex justify-center items-center h-20 lg:h-10 w-50'>Add Note </button>
            </form>
            <div className='mt-10 h-30 lg:h-full lg:m-0 lg:border-l-5 lg:border-white '>
                <h2 className='text-3xl text-center text-amber-300'>Your Notes</h2>
                <div className='w-full mt-10 grid grid-cols-2 gap-3 h-60 overflow-auto  lg:p-5 lg:mt-0 lg:grid lg:grid-cols-2 lg:width-1/2 lg:h-90 lg:overflow-auto'>
                    {task.map((taskObj, index) => {
                        return <div key={index} className='card h-40 w-40 lg:h-52 lg:w-45 bg-amber-300 flex flex-col rounded-md overflow-auto'>
                            <div className='mt-1 ml-6 flex justify-around '>
                                <div className='bg-blue-950 h-2 w-2 rounded-full'></div>
                                <div className='bg-blue-950 h-2 w-2 rounded-full'></div>
                                <div className='bg-blue-950 h-2 w-2 rounded-full'></div>
                                <div className='bg-blue-950 h-2 w-2 rounded-full'></div>
                                <button key={index}
                                    onClick={() => deleteNote(taskObj)}><Delete size={17}></Delete>
                                </button>
                            </div>

                            <h2 className='font-bold text-center text-xl'>{taskObj.title}</h2>
                            <p className='px-2'>{taskObj.details}</p>
                        </div>
                    })}

                </div>
            </div>
        </div >
    )
}

export default Form