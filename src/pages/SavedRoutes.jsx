import React, { useContext, useEffect, useRef } from 'react'
import HomeFooter from '../components/NormalComponents/HomeFooter'
import Navbar from '../components/common/Navbar'
import HeroSection from '../components/NormalComponents/HeroSection'
import MainBodyRoutes from '../components/NormalComponents/MainBodyRoutes'
import { RouteContext } from '../context/RouterContext'
import MainRouteDetails from '../components/NormalComponents/MainRouteDetails'
import { ErrorMsg } from '../components/NormalComponents/ErrorMsg'
import Lenis from 'lenis'
import { MapErrorComponent } from '../components/NormalComponents/MapErrorComponent'
import NavbarMobile from '../components/common/NavbarMobile'
import FooterBarMobile from '../components/common/FooterBarMobile'
import MainSavedRoutes from '../components/NormalComponents/MainSavedRoutes'
import SideBarMobile from '../components/common/SideBarMobile'

const SavedRoutes = () => {
  const {RouteId, setRouteId} = useContext(RouteContext);
  const {FromInput, setFromInput} = useContext(RouteContext); 
  const {ToInput, setToInput} = useContext(RouteContext);
  const {Error, setError} = useContext(RouteContext);
  const {MapError, setMapError} = useContext(RouteContext);
  const {SessionExpired, setSessionExpired} = useContext(RouteContext);
  const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
  const {HideFooter, setHideFooter} = useContext(RouteContext);
  const {IsMenuOpen, setIsMenuOpen} = useContext(RouteContext);
  const {NoSavedRoute, setNoSavedRoute} = useContext(RouteContext);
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
        
        {/* {MapError == true? <MapError /> : <MainRouteDetails />}
        // {SessionExpired == true? <ErrorMsg /> : <MainRouteDetails />} //Terrible Logic Error => If MapError as well as SessionExpired were false => they will both render the component in else i.e, twice renders!!!*/}

        {NoSavedRoute == true ? <ErrorMsg /> :
        <MainSavedRoutes />
        }
       
        
        <HomeFooter />
        <FooterBarMobile />
    </div>
    
    </>
  )
}

export default SavedRoutes