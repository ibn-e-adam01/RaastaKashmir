import React from 'react'
import PngLogoFooter from '../../assets/FooterHomeLogo.png'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'

const HomeFooter = () => {
  return (
    <>
    
    <nav className='2xl:absolute relative md:hidden z-10 top-29 2xl:top-auto 2xl:bottom-0 w-full h-15 font-semibold hidden lg:flex items-center justify-between px-5 py-3 border-t border-zinc-200 bg-[#edf7f1]'>
        <div className='text-[#164b3a] text-xs flex items-center justify-center gap-4 w-auto px-5'>
            <p>RaastaKashmir</p>
            <p>•</p>
            <p>Project Blueprint</p>
            <p className='md:hidden lg:flex'>•</p>
            <p className='md:hidden lg:flex'>Demonstration data, not verified</p>
        </div>

        <div className='text-[#164b3a] text-xs flex items-center justify-center gap-4 w-auto px-5'>
            <p>Version 1.0</p>
            <p>•</p>
            <p>December 2026</p>
            <p>•</p>
            <Link className='hover:underline active:underline' to='/reach-out-to-us'>Contact Us</Link>
            
            <div className='h-5 w-[0.08rem] opacity-80 bg-zinc-300'></div>
            
            <Link className='flex gap-1 items-center justify-center'><FontAwesomeIcon className='text-red-700' icon={faHeart}/>Kashmir</Link>
        </div>

    </nav>
    
    </>
  )
}

export default HomeFooter