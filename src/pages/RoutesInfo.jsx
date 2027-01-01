import React, { useContext, useEffect, useRef } from 'react'
import HomeFooter from '../components/NormalComponents/HomeFooter'
import Navbar from '../components/common/Navbar'
import HeroSection from '../components/NormalComponents/HeroSection'
import MainBodyRoutes from '../components/NormalComponents/MainBodyRoutes'
import { RouteContext } from '../context/RouterContext'
import Lenis from 'lenis'
import { NoRoute } from '../components/NormalComponents/NoRoute'
import NavbarMobile from '../components/common/NavbarMobile'
import FooterBarMobile from '../components/common/FooterBarMobile'
import SideBarMobile from '../components/common/SideBarMobile'

const RoutesInfo = () => {
  const {RouteId, setRouteId} = useContext(RouteContext);
  const {FromInput, setFromInput} = useContext(RouteContext); 
  const {ToInput, setToInput} = useContext(RouteContext);
  const {NoRouteAvailable, setNoRouteAvailable} = useContext(RouteContext);
  const {HideFooter, setHideFooter} = useContext(RouteContext);
  const {IsMenuOpen, setIsMenuOpen} = useContext(RouteContext);
  const lastScrollY = useRef(0);

useEffect(() => {
  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if(currentScrollY > lastScrollY.current){
      setHideFooter(true);
    } else {
      setHideFooter(false);
    }

    lastScrollY.current = currentScrollY;
  }

  window.addEventListener("scroll", handleScroll);
  window.scrollTo({
                      top: 0,
                      left: 0,
                      behavior: "smooth"
    });
  // Initialize Lenis
  const lenis = new Lenis(); //new lenis instance
  let rafId;
  // Use requestAnimationFrame to continuously update the scroll
  function raf(time) {
  lenis.raf(time);
  rafId = requestAnimationFrame(raf);
  }
  rafId = requestAnimationFrame(raf);

  //cleanup
  return () => {
    cancelAnimationFrame(rafId);
    lenis.destroy();
    window.removeEventListener("scroll", handleScroll);
  }
},[]);

  return (
    <>
    
    <div className='w-full flex flex-col min-h-screen items-center justify-start'>
        <Navbar />
        <NavbarMobile />

        {IsMenuOpen == true &&
        <div className='w-full bg-black/50 top-0 z-50 flex md:hidden items-center justify-end h-screen fixed'>
          <SideBarMobile />
        </div>
        }


        <HeroSection />

        {NoRouteAvailable? <NoRoute /> : <MainBodyRoutes RouteId={RouteId} setRouteId={setRouteId}/>}
        <HomeFooter />
        <FooterBarMobile />
    </div>
    
    </>
  )
}

export default RoutesInfo