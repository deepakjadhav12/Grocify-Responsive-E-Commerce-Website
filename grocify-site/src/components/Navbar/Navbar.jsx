import React, { useEffect, useState } from 'react'
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearchSharp } from "react-icons/io5";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { Link } from 'react-router-dom';

const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    }

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        }

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [])
        

  return (
    <header className={`bg-white fixed top-0 left-0 right-0 shadow-md z-50 ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,0.1)]' : ''}`}>
        <nav className='max-w-[1150px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center px-4'>
            {/* Logo */}
            <Link to="/" className='text-3xl font-bold'>
                Gr<span className='text-orange-500 uppercase'>o</span>cify
            </Link>

            {/* Desktop Menu */}
            <ul className='md:flex items-center gap-10 hidden'>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a>
                </li>
            </ul>

            {/* Nav Action */}
            <div className='flex items-center gap-x-5'>
                {/* Input Field */}
                <div className='md:flex p-1 border-orange-500 border-2 rounded-full hidden'>
                    <input type="text" name="text" id="text" placeholder='Search...' autoComplete='off' 
                    className='flex-1 h-[5vh] outline-none px-3' />
                    <button className='bg-orange-500 text-white p-2 rounded-full flex items-center justify-center hover:bg-orange-600'>
                        <IoSearchSharp />
                    </button>
                </div>

                <a href="#" className='text-zinc-800 text-2xl'>
                    <GoHeartFill />
                </a>

                <a href="#" className='text-zinc-800 text-2xl'>
                    <HiShoppingBag />
                </a>

                {/* Hamburger */}
                <a href='#' className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
                    {showMenu ? <TbMenu3 /> : <TbMenu2 />}
                </a>
            </div>

            {/* Mobile Menu */}
            <ul className={`flex flex-col gap-y-12 shadow-xl bg-orange-500/15 backdrop-blur-xl rounded-xl items-center p-8 gap-x-10 md:hidden absolute top-30 -left-full transform -translate-x-1/2 ${showMenu ? 'left-1/2' : '-left-full'} transition-all duration-300 ease-in-out`}>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a>
                </li>
                <li className='flex p-1 border-orange-500 border-2 rounded-full md:hidden'>
                    <input type="text" name="text" id="text" placeholder='Search...' autoComplete='off' 
                    className='flex-1 h-[5vh] outline-none px-3' />
                    <button className='bg-orange-500 text-white p-2 rounded-full flex items-center justify-center hover:bg-orange-600'>
                        <IoSearchSharp />
                    </button>
                </li>
            </ul>
        </nav>
    </header>
  )
}

export default Navbar
