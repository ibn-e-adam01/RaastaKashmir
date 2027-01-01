import React, { useContext } from 'react'
import PngLogo from '../../assets/RaastaKashmirPNGLogo.png'
import TextLogo from '../../assets/RaastaKashmirTextLogo.png'
import { RouteContext } from '../../context/RouterContext'

const NavbarMobile = () => {

    const {IsMenuOpen, setIsMenuOpen} = useContext(RouteContext);
    const {RoutesPage, setRoutesPage} = useContext(RouteContext);
    const {HomePage, setHomePage} = useContext(RouteContext);

  return (
    <>
    
    
    <nav className={`w-full fixed z-130 md:hidden border-b border-[#7eb1a37c]  ${IsMenuOpen == true || HomePage == true || RoutesPage == true? 'bg-[#f3fdf7]' : 'bg-[#f3fdf7]/70'} text-[#000000] flex items-center justify-between px-6 py-2`}>


        <div onClick={() => {
                    navigate('/');
                }} className={` cursor-pointer hover:scale-98 active:scale-98 flex items-center justify-start w-full rounded-4xl`}>
                    <div className='w-9 flex items-center justify-center h-full object-cover'>
                        <img src={PngLogo} alt="" />
                    </div>
                    <div className='w-25 flex items-center justify-center h-full object-cover'>
                        <img src={TextLogo} alt="" />
                    </div>
         </div>

    
    <div className='w-full flex items-center justify-end'>
        <button onClick={() => {
            setIsMenuOpen(!IsMenuOpen);
        }} className='hover:scale-98 active:scale-98 text-xl font-semibold'>☰</button>
    </div>






    </nav>
    
    
    
    </>
  )
}

export default NavbarMobile