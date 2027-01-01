import React, { useContext, useState } from 'react'
import PngLogo from '../../assets/RaastaKashmirPNGLogo.png'
import TextLogo from '../../assets/RaastaKashmirTextLogo.png'
import { Link, useNavigate } from 'react-router-dom'
import { RouteContext } from '../../context/RouterContext'
import { faBug } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Navbar = () => {
    const {RoutesPage, setRoutesPage} = useContext(RouteContext);
    const {HomePage, setHomePage} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const [IsSavedOpen, setIsSavedOpen] = useState(false);
    const navigate = useNavigate();
  return (
    <>
    
    <nav className={`w-full h-15 font-semibold hidden md:flex items-center justify-between px-5 py-3 ${IsRouteDetails == true? '' : 'bg-[#164b3a]'}`}>
        <div onClick={() => {
            navigate('/');
            setIsRouteDetails(false);
        }} className={` cursor-pointer hover:scale-98 active:scale-98 flex items-center justify-center relative top-6 w-auto px-5 rounded-4xl ${IsRouteDetails? 'bg-[#ffffff]' : 'bg-[#f8f7f2]'}`}>
            <div className='w-15 flex items-center justify-center h-full object-cover'>
                <img src={PngLogo} alt="" />
            </div>
            <div className='w-38 flex items-center justify-center h-full object-cover'>
                <img src={TextLogo} alt="" />
            </div>
        </div>

        <div className='text-zinc-600 flex items-center relative top-6 justify-center gap-4 lg:gap-8 w-auto px-2'>
            <Link to='/' onClick={() => {
                setHomePage(true);
                setRoutesPage(false);
                setIsSavedOpen(false);
                setIsRouteDetails(false);
            }} className={`${HomePage == true? 'text-green-800' : ''} outline-none flex items-center justify-center px-4 py-2 rounded-4xl ${IsRouteDetails? 'bg-[#ffffff]' : 'bg-[#f8f7f2]'}`}>Home</Link>
            <Link to='/routes' onClick={() => {
                setHomePage(false);
                setRoutesPage(true);
                setIsSavedOpen(false);
                setIsRouteDetails(false);
            }} className={`${RoutesPage == true? 'text-green-800' : ''} outline-none flex items-center justify-center px-4 py-2 rounded-4xl ${IsRouteDetails? 'bg-[#ffffff]' : 'bg-[#f8f7f2]'}`}>Routes</Link>
            <Link to='/routes/savedRoutes' onClick={() => {
                setHomePage(false);
                setRoutesPage(false);
                setIsSavedOpen(true)
                setIsRouteDetails(true);
            }} className={`${IsSavedOpen == true? 'text-green-800' : ''} outline-none flex items-center justify-center px-4 py-2 rounded-4xl ${IsRouteDetails? 'bg-[#ffffff]' : 'bg-[#f8f7f2]'}`}>Saved</Link>
            <Link to='/aboutRaastaKashmir' className={`flex items-center justify-center px-4 py-2 outline-none rounded-4xl ${IsRouteDetails? 'bg-[#ffffff]' : 'bg-[#f8f7f2]'}`}>About</Link>
            <Link to='/feedback/reportAnIssue' className={`lg:static md:fixed z-50 bottom-10 right-10 flex gap-2 items-center justify-center px-4 py-2 outline-none rounded-4xl ${IsRouteDetails? 'border-2 border-red-800 text-red-800' : 'bg-red-800 text-white'}`}><FontAwesomeIcon className={`${IsRouteDetails? 'text-red-800' : 'text-white'}`} icon={faBug} />Report An Issue</Link>
        </div>

    </nav>
    
    </>
  )
}

export default Navbar