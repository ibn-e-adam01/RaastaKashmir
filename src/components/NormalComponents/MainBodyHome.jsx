import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Locations from '../../data/locations.json'
import Routes from '../../data/routes.json'
import React, { useContext, useEffect } from 'react'
import { RouteContext } from '../../context/RouterContext'
import { useNavigate } from 'react-router-dom'


const MainBodyHome = ({Routes, RoutesMatched, setRoutesMatched}) => {
    const {RouteId, setRouteId} = useContext(RouteContext);
    const {FromInput, setFromInput} = useContext(RouteContext); 
    const {ToInput, setToInput} = useContext(RouteContext);
    const {RoutesPage, setRoutesPage} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {HomePage, setHomePage} = useContext(RouteContext);
    const navigate = useNavigate();

    useEffect(() => {
        setIsRouteDetails(false);
        setRoutesPage(false);
    },[]);
  return (
    <>
    <main className=' flex flex-col items-start relative md:top-16 top-72 md:h-full h-auto w-full justify-center gap-3 px-5 py-2'>

        <>

    <div className='PopularDestinations w-full flex flex-col items-start justify-center gap-3'>
        <div className='w-full flex items-center justify-start'>
        <h1 className='text-lg font-serif text-[#164b3a] '>Popular destinations</h1>
        </div>
        <div className='md:flex-row flex-col flex w-full gap-3 items-center justify-center'>
        {Locations && Locations.slice(0,4).map((location) => (
        <div key={location.id} onClick={() => {
            setToInput(location.name);
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth"
                });
        }} className='w-full flex  items-center justify-center gap-3'>
            <div className='Destination flex cursor-pointer hover:bg-[#f1f7f2] px-3 py-2 flex-col items-start justify-center rounded-xl bg-[#ffffff] border-2 border-[#e5e8e3] h-14 w-full'>
                <h2 className='text-md font-semibold tracking-tighter'>{location.name}</h2>
                <div className='text-xs font-semibold text-zinc-500 flex items-center justify-start w-full gap-1'>
                    <h4>{location.district}</h4>
                </div>
            </div>
        </div>
      
        ))}
        </div>
    </div>

    <div className='PopularRoutes w-full flex flex-col items-start justify-center gap-3'>
        <h1 className='text-lg font-serif text-[#164b3a] '>Popular routes</h1>
        <div className='w-full md:flex-row flex-col flex items-center justify-start gap-3'>
            {Routes.routes && Routes.routes.slice(0,3).map((route) => (
            <div key={route.id} onClick={() => {
                setRouteId(route.id);
                // console.log(route.id);
                setFromInput(route.from);
                setToInput(route.to);
                navigate('/routes');
            }} className='cursor-pointer hover:bg-[#f1f7f2] Route flex px-3 py-2 items-center justify-between rounded-xl bg-[#ffffff] border-2 border-[#e5e8e3] h-14 w-full'>
                <h2 className='text-md font-semibold tracking-tighter'>{route.from} - {route.to}</h2>
                <FontAwesomeIcon className='text-[#164b3a]' icon={faArrowRight}/>
            </div>

            ))
            }
            
        </div>
    </div>

    <div className='TransportCategories w-full flex flex-col items-start justify-center gap-3'>
        <h1 className='text-lg font-serif text-[#164b3a] '>Transport categories</h1>
        <div className='w-full md:flex-row flex-col flex items-center justify-start gap-3'>
            <div className='Transport flex px-3 py-3 flex-col items-start justify-center rounded-xl bg-[#ffffff] gap-1 border-2 border-[#e5e8e3] h-auto w-full'>
                <div className='text-sm font-semibold tracking-tighter text-[#164b3a] bg-[#069f6f4f] px-2 flex items-center justify-center rounded-md border border-dashed border-[#164b3a]'><h2>Bus</h2></div>
                <div className='text-xs font-semibold text-zinc-500 flex items-center justify-start w-full gap-1'>
                    <h4>Larger vehicles, </h4>
                    <h4>fixed corridors</h4>
                </div>
            </div>
            <div className='Transport flex px-3 py-3 flex-col items-start justify-center rounded-xl bg-[#ffffff] gap-1 border-2 border-[#e5e8e3] h-auto w-full'>
                <div className='text-sm font-semibold tracking-tighter text-[#164b3a] bg-[#069f6f4f] px-2 flex items-center justify-center rounded-md border border-dashed border-[#164b3a]'><h2>Sumos</h2></div>
                <div className='text-xs font-semibold text-zinc-500 flex items-center justify-start w-full gap-1'>
                    <h4>Frequent local services</h4>
                </div>
            </div>
            <div className='Transport flex px-3 py-3 flex-col items-start justify-center rounded-xl bg-[#ffffff] gap-1 border-2 border-[#e5e8e3] h-auto w-full'>
                <div className='text-sm font-semibold tracking-tighter text-[#4b3716] bg-[#b8740840] px-2 flex items-center justify-center rounded-md border border-dashed border-[#164b3a]'><h2>Shared taxi</h2></div>
                <div className='text-xs font-semibold text-zinc-500 flex items-center justify-start w-full gap-1'>
                    <h4>Seat-based, faster hops</h4>
                </div>
            </div>
            
           
            
        </div>
    </div>

        </>

    </main>
    
    
    </>
  )
}

export default MainBodyHome