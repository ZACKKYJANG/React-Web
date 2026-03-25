import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import ThemeToggleButton from './ThemeToggleButton'

function Navbar() {

    const [toggle, setToggle] = useState(false)

    const handleToggle = () => {
        setToggle(!toggle)
    }
    return (
        <nav className=' shadow-md  relative dark:bg-zinc-900 dark:text-white'>
            <div className='container mx-auto '>
                <div className=' flex md:items-center flex-col md:flex-row md:justify-between'>
                    <Link to="/">
                        <div className='flex items-center'>
                            <img src="/img/react-logo.png" alt='' width={70} height={40} />
                            <h1>ReactDev</h1>
                        </div>
                    </Link>

                    <svg onClick={handleToggle} className='absolute top-5 right-5 curcorpointer md:hidden'  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={24} height={24} ><path fill="rgb(0, 0, 0)" d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z"/></svg>


                    <ul className={`flex flex-col gap-3 pl-6 md:flex md:flex-row md:my-0 md:gap-7 pl-0 md:items-center ${toggle ? 'block' : 'hidden' }`}>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/blog">Blog</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <ThemeToggleButton/>

                    </ul>
                    
                </div>

            </div>

        </nav>
    )
}

export default Navbar
