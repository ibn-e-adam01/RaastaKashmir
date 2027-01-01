import { faEnvelope, faMessage } from '@fortawesome/free-regular-svg-icons'
import { faCircleInfo, faInfo } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RouteContext } from '../../context/RouterContext'

const SideBarMobile = () => {
    const {IsMenuOpen, setIsMenuOpen} = useContext(RouteContext);
    const {RoutesPage, setRoutesPage} = useContext(RouteContext);
    const {HomePage, setHomePage} = useContext(RouteContext);
  return (
    
    <>
    
    
    <motion.aside initial={{scaleX: 0}} animate={{scaleX: 1}} transition={{
        duration: 0.3,
        ease: [0.76, 0, 0.24, 1]
    }} style={{
        transformOrigin: "right"
    }} className='w-7/10 fixed h-screen bg-[#f3fdf7]'>

    <div className='flex relative top-20 items-start flex-col justify-between'>
    <div className='flex items-center justify-center w-full flex-col'>
        <div className='w-full flex items-center justify-start px-7'>
        <h3 className='font-semibold tracking-tighter text-zinc-600 text-xs'>EXPLORE</h3>
        </div>
        <Link to='/aboutRaastaKashmir' onClick={() => {
            setIsMenuOpen(false);
            setHomePage(false);
            setRoutesPage(false);
            }} className='w-9/10 h-auto py-2 flex gap-2 rounded-lg text-[#ffffff] bg-[#164b3a] my-3 items-center justify-start px-5 font-semibold tracking-tighter'><FontAwesomeIcon className='text-sm' icon={faInfo} /> About</Link>
    </div>

    <div className='flex items-center justify-center w-full flex-col'>
        <div className='w-full flex items-center justify-start px-7'>
        <h3 className='font-semibold tracking-tighter text-zinc-600 text-xs'>SUPPORT</h3>
        </div>
        <Link to='/feedback/reportAnIssue' onClick={() => {
            setIsMenuOpen(false);
            setHomePage(false);
            setRoutesPage(false);
        }} className='w-9/10 rounded-lg h-auto py-2 gap-2 flex items-center border-2 border-[#164b3a] text-[#164b3a] my-3 justify-start px-5 font-semibold tracking-tighter'><FontAwesomeIcon className='' icon={faMessage} /> Report an issue</Link>
        <Link to='/reach-out-to-us' onClick={() => {
            setIsMenuOpen(false);
            setHomePage(false);
            setRoutesPage(false);
        }} className='w-9/10 rounded-lg h-auto py-2 flex gap-2 items-center border-2 border-[#164b3a] text-[#164b3a] my-3 justify-start px-5 font-semibold tracking-tighter'><FontAwesomeIcon className='' icon={faEnvelope} /> Contact</Link>

        <div className='w-full flex flex-col items-start justify-end px-7'>
        <p className='font-semibold tracking-tighter text-zinc-600 text-xs'>RaastaKashmir · Version 1.0</p>
        <p className='font-semibold tracking-tighter text-zinc-600 text-xs'>Find Your Way Around Kashmir.</p>
        </div>
        
    </div>
    </div>



    </motion.aside>
    
    
    
    </>

  )
}

export default SideBarMobile