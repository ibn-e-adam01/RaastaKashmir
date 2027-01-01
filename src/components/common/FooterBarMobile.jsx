import React, { useContext, useState } from 'react'
import PngLogo from '../../assets/RaastaKashmirPNGLogo.png'
import TextLogo from '../../assets/RaastaKashmirTextLogo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faHeart } from '@fortawesome/free-regular-svg-icons'
import { faExchange } from '@fortawesome/free-solid-svg-icons'
import { RouteContext } from '../../context/RouterContext'
import { Link } from 'react-router-dom'
import {motion} from 'framer-motion'

const FooterBarMobile = () => {
    const {RoutesPage, setRoutesPage} = useContext(RouteContext);
    const {HomePage, setHomePage} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {NoRouteAvailable, setNoRouteAvailable} = useContext(RouteContext);
    const {HideFooter, setHideFooter} = useContext(RouteContext);
    const {IsMenuOpen, setIsMenuOpen} = useContext(RouteContext);
    const [IsSavedOpen, setIsSavedOpen] = useState(false);
  return (
    <>
    
    
    <motion.footer className={`w-full border-t border-[#7eb1a37c] fixed bottom-0 inset-x-0 botton-0 left-0 z-130 md:hidden ${IsMenuOpen == true? 'bg-[#f3fdf7]' : 'bg-[#f3fdf7]/80'} text-[#000000] flex items-center justify-evenly gap-7 py-3`} animate={{
        y: HideFooter? "100%" : "0%"
    }} transition={{
        duration: 0.3,
        ease: "easeInOut"
    }}>


        

    
    <Link to='/' onClick={() => {
        setHomePage(true);
        setNoRouteAvailable(false);
        setIsRouteDetails(false);
        setIsMenuOpen(false);
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        })

    }} className={`flex flex-col active:scale-98 items-center cursor-pointer ${HomePage == true? 'text-[#164b3a]' : 'text-zinc-700'} justify-center gap-1`}>
        <FontAwesomeIcon className='text-sm' icon={faHouse}/>
        <h1 className='text-xs font-semibold tracking-tighter'>Home</h1>
    </Link>
    <Link to='/routes' onClick={() => {
        setHomePage(false);
        setRoutesPage(true);
        setIsRouteDetails(false);
        setIsMenuOpen(false);
        window.scrollTo({
            top: 500,
            left: 0,
            behavior: "smooth"
        })

    }} className={`flex flex-col active:scale-98 items-center cursor-pointer ${RoutesPage == true? 'text-[#164b3a]' : 'text-zinc-700'} justify-center gap-1`}>
        <FontAwesomeIcon className='text-sm' icon={faExchange}/>
        <h1 className='text-xs font-semibold tracking-tighter text-zinc-700'>Routes</h1>
    </Link>
    <Link to='/routes/savedRoutes' onClick={() => {
        setHomePage(false);
        setRoutesPage(false);
        setIsSavedOpen(true);
        setIsMenuOpen(false);
        setIsRouteDetails(true);
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        })
    }} className={`flex flex-col ${IsSavedOpen == true? 'text-[#164b3a]' : 'text-zinc-700'} active:scale-98 items-center cursor-pointer justify-center gap-1`}>
        <FontAwesomeIcon className='text-sm' icon={faHeart}/>
        <h1 className='text-xs font-semibold tracking-tighter text-zinc-700'>Saved</h1>
    </Link>






    </motion.footer>
    
    
    
    </>
  )
}

export default FooterBarMobile