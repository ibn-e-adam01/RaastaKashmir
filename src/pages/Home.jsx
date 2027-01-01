import React, { useContext, useEffect, useRef, useState } from 'react'
import Navbar from '../components/common/Navbar'
import HeroSection from '../components/NormalComponents/HeroSection'
import MainBodyHome from '../components/NormalComponents/MainBodyHome'
import HomeFooter from '../components/NormalComponents/HomeFooter'
import Routes from '../data/routes.json'
import { RouteContext } from '../context/RouterContext'
import { NoRoute } from '../components/NormalComponents/NoRoute'
import Lenis from 'lenis'
import NavbarMobile from '../components/common/NavbarMobile'
import FooterBarMobile from '../components/common/FooterBarMobile'
import SideBarMobile from '../components/common/SideBarMobile'

export const Home = () => {
  const [RoutesMatched, setRoutesMatched] = useState(false);
   const {RoutesPage, setRoutesPage} = useContext(RouteContext);
   const {HomePage, setHomePage} = useContext(RouteContext);
   const {RouteId, setRouteId} = useContext(RouteContext);
   const {FromInput, setFromInput} = useContext(RouteContext); 
    const {ToInput, setToInput} = useContext(RouteContext);
    const {NoRouteAvailable, setNoRouteAvailable} = useContext(RouteContext);
    const {HideFooter, setHideFooter} = useContext(RouteContext);
    const {IsMenuOpen, setIsMenuOpen} = useContext(RouteContext);
    const lastScrollY = useRef(0);

useEffect(() => {
  setNoRouteAvailable(false);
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

  setHomePage(true);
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
    
    <div className='w-full flex min-h-screen flex-col items-center justify-start'>
        <Navbar />
        <NavbarMobile />
        {IsMenuOpen == true &&
        <div className='w-full bg-black/50 top-0 z-50 flex md:hidden items-center justify-end h-screen fixed'>
          <SideBarMobile />
        </div>
        }
        <HeroSection Routes={Routes}  RoutesMatched={RoutesMatched} setRoutesMatched={setRoutesMatched}/>
        
        {NoRouteAvailable? <NoRoute /> : <MainBodyHome Routes={Routes} RoutesMatched={RoutesMatched} setRoutesMatched={setRoutesMatched}/>}
        <HomeFooter />
        <FooterBarMobile />
    </div>
    
    </>
  )
}
