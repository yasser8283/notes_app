import React from 'react'
import {NotepadText} from 'lucide-react'
const Navbar = () => {
    return (
        <div className='w-full font-mono flex flex-row gap-5 px-5 py-5 bg-gray-900 text-amber-300'>
            <NotepadText size={33} />
            <h3 className = 'text-2xl  font-bold uppercase tracking-widest '>Note-Taking</h3>
        </div>
    )
}

export default Navbar