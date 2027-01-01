import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { faHeart as regularHeart } from '@fortawesome/free-regular-svg-icons'
import { faHeart  as solidHeart} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { RouteContext } from '../../context/RouterContext'
import Routes from '../../data/routes.json'
import { Route, useNavigate } from 'react-router-dom'


const MainBodyRoutes = ({RoutesMatched, setRoutesMatched}) => {
    const {RouteId, setRouteId} = useContext(RouteContext);
    const {savedIds, setsavedIds} = useContext(RouteContext);
    const {FromInput, setFromInput} = useContext(RouteContext); 
    const {ToInput, setToInput} = useContext(RouteContext);
    const {RoutesPage, setRoutesPage} = useContext(RouteContext);
    const {HomePage, setHomePage} = useContext(RouteContext);
    const {TransportType, setTransportType} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {NoRouteAvailable, setNoRouteAvailable} = useContext(RouteContext);
    const {Error, setError} = useContext(RouteContext);
    const {SessionExpired, setSessionExpired} = useContext(RouteContext);
    const {SelectedType, setSelectedType} = useContext(RouteContext);
    const {SortedBy, setSortedBy} = useContext(RouteContext);
    const navigate = useNavigate();
    let filteredRoute;
    
    filteredRoute = RouteId? Routes.routes.filter((route) => (
            route.id.toLowerCase().includes(RouteId.toLowerCase()))) : [];

    let visibleOptions = filteredRoute[0]?.transportOptions ?? [];
  
    
  
    try{
       if(RouteId){
        if(SelectedType !== 'All'){
            visibleOptions = visibleOptions.filter(transport => 
            transport.transport.toLowerCase().includes(SelectedType.toLowerCase())
        )   
        } setNoRouteAvailable(false);
         } else {
            setNoRouteAvailable(true);
        }

        if(SortedBy === 'lowest-fare'){
            visibleOptions = [...visibleOptions].sort((a,b) => a.fare - b.fare);
        } else if (SortedBy === 'shortest-duration'){

            visibleOptions = [...visibleOptions].sort((a,b) => {
                const getMinutes = (time) => {
                    const hours = Number(time.match(/(\d+)\s*hr/)?.[1] || 0);
                    const minutes = Number(time.match(/(\d+)\s*min/)?.[1] || 0);

                    return hours * 60 + minutes;
                };
                return getMinutes(a.time) - getMinutes(b.time);
            });
        }
          else if (SortedBy === 'fewest-stops'){
            visibleOptions = [...visibleOptions].sort((a,b) => a.stops.length - b.stops.length);
        }
            
       
    } catch (error) {
        setError(true);
    }

    useEffect(() => {
        setIsRouteDetails(false);
        
    },[filteredRoute]);

    useEffect(() => {
         if(window.matchMedia("(max-width: 767px)").matches && RoutesPage){
            window.scrollTo({
                    top: 500,
                    left: 0,
                    behavior: "smooth"
            });
        }
        setHomePage(false);
    },[])

    
  return (
    <>
    
    {filteredRoute && filteredRoute.map(route => (
        <>
    <main key={route.id} className=' flex flex-col items-start relative md:top-18 top-72 w-full justify-center gap-3 md:px-5 px-3 py-2'>

    <div className='OptionsRoutes w-full flex flex-col items-start justify-center gap-3'>
        <div className='flex md:px-0 px-3 md:flex-row flex-col items-start md:gap-0 gap-5 md:items-center w-full justify-between'>
        <div>
        
        <h1 className='text-lg font-serif text-[#164b3a] '>3 Options to {route.to}</h1>
        
        <div className='text-sm font-semibold tracking-tighter border border-dashed text-[#4b3716] bg-[#b8740840] px-2 flex items-center justify-center rounded-md'><h2>Demo Routes, fares and times</h2></div>
        </div>
        <div className='flex items-center justify-between md:justify-center md:gap-3 md:w-auto w-full'>

        <button onClick={() => {
            setSelectedType('All');
        }} className={`${SelectedType == 'All'? 'bg-[#164b3a] text-white' : 'bg-[#ffffff] text-[#164b3a]'} w-auto px-3 py-1 border-2 border-[#e5e8e3] rounded-4xl`}>
        <h1 className='md:text-sm text-xs font-semibold'>All</h1>
        </button>
        <button onClick={() => {
            
            setSelectedType(route.transportOptions[0].transport);

        }} className={`${SelectedType == route.transportOptions[0].transport? 'bg-[#164b3a] text-white' : 'bg-[#ffffff] text-[#164b3a]'} w-auto px-3 py-1 border-2 border-[#e5e8e3] rounded-4xl`}>
        <h1 className='md:text-sm text-xs font-semibold  '>{route.transportOptions[0].transport}</h1>
        </button>
        <button onClick={() => {
            setSelectedType(route.transportOptions[1].transport);
        }} className={`${SelectedType == route.transportOptions[1].transport? 'bg-[#164b3a] text-white' : 'bg-[#ffffff] text-[#164b3a]'} w-auto px-3 py-1 border-2 border-[#e5e8e3] rounded-4xl`}>
        <h1 className='md:text-sm text-xs font-semibold '>{route.transportOptions[1].transport}</h1>
        </button>
        <button onClick={() => {
            setSelectedType(route.transportOptions[2].transport);
        }} className={`${SelectedType == route.transportOptions[2].transport? 'bg-[#164b3a] text-white' : 'bg-[#ffffff] text-[#164b3a]'} w-auto px-3 py-1 border-2 border-[#e5e8e3] rounded-4xl`}>
        <h1 className='md:text-sm text-xs font-semibold'>{route.transportOptions[2].transport}</h1>
        </button>
        <div className='w-auto bg-[#ffffff] border-2 hidden md:flex border-[#e5e8e3] py-1 rounded-4xl px-3 items-center justify-center'>
            <p className='text-xs font-semibold tracking-tight text-zinc-500'>Sort by: </p>
        <select onChange={(e) => {
            setSortedBy(e.target.value);
        }} className=' text-sm outline-none font-semibold text-[#164b3a] tracking-tight w-auto  '>
            <option value="recommended" disabled>Recommended</option>
            <option value="lowest-fare" >Lowest fare</option>
            <option value="shortest-duration" >Shortest duration</option>
            <option value="fewest-stops" >Fewest stops</option>
        </select>
        </div>
        </div>
        <div className='w-auto bg-[#ffffff] md:hidden border-2 border-[#e5e8e3] py-1 rounded-4xl px-3 flex items-center justify-center'>
            <p className='text-xs font-semibold tracking-tight text-zinc-500'>Sort by: </p>
        <select onChange={(e) => {
            setSortedBy(e.target.value);
        }} className=' text-xs outline-none font-semibold text-[#164b3a] tracking-tight w-auto  '>
            <option value="recommended" disabled>Recommended</option>
            <option value="lowest-fare" >Lowest fare</option>
            <option value="shortest-duration" >Shortest duration</option>
            <option value="fewest-stops" >Fewest stops</option>
        </select>
        </div>
        </div>
        
        <div className='w-full flex flex-col md:grid lg:grid-cols-3 md:grid-cols-2 items-center justify-start gap-3'>
            

            {visibleOptions && visibleOptions.map((transport) => (
            <>
            <div key={transport.transport} className='TranportRoute flex px-5 gap-3 py-5 flex-col items-start justify-center rounded-xl bg-[#ffffff] border-2 border-[#e5e8e3] h-auto w-full'>
                <div className='flex items-center justify-between w-full'>
                <div className='flex w-full items-center justify-start gap-3'>
                    <div className={`text-xs font-semibold tracking-tighter border border-dashed ${transport.transport == 'Bus'? ('text-[#164b3a] bg-[#bdf7e5]') : transport.transport == 'Sumo'? ('text-[#164b3a] bg-[#bdf7e5]') : ('text-[#4b3716] bg-[#b8740840]')} px-2 flex items-center justify-center rounded-md`}><h2>{transport.transport}</h2></div>
                    <div className={`text-xs font-semibold tracking-tighter border border-dashed ${transport.transport == 'Bus'? ('text-[#164b3a] bg-[#bdf7e5]') : transport.transport == 'Sumo'? ('text-[#164b3a] bg-[#bdf7e5]') : ('text-[#4b3716] bg-[#b8740840]')} px-2 flex items-center justify-center rounded-md`}><h2>{transport.transport === 'Bus'? ('Lowest fare') : transport.transport == 'Sumo'? ('Usually used') : ('Faster service')}</h2></div>
                </div>
                <button onClick={() => {

                    const updatedIds = savedIds.includes(transport.routeId)? savedIds.filter(id =>
                        id !== transport.routeId
                    ) : [...savedIds, transport.routeId];

                    setsavedIds(updatedIds);
                    localStorage.setItem("RouteId", JSON.stringify(updatedIds));

                    // if(!savedIds.includes(transport.routeId)){
                    //     savedIds.push(transport.routeId);
                    //     setIsSaved(true);
                    // } else {
                    //     savedIds = savedIds.filter(id =>
                    //         id !== transport.routeId
                    //     );
                    //     setIsSaved(false);
                    // }
                    // localStorage.setItem("RouteId", JSON.stringify(savedIds));
                }} className='w-auto cursor-pointer hover:scale-98 active:scale-98'>
                    {savedIds.includes(transport.routeId)?
                    <FontAwesomeIcon className='text-lg' icon={solidHeart}/> :
                    <FontAwesomeIcon className='text-lg' icon={regularHeart}/>
                    }
                </button>
                </div>
                <h2 className='text-md font-semibold tracking-tighter'>{route.from} - {route.to}</h2>
                <div className='w-full flex items-center justify-center'>
                    <div className='h-1 flex items-center justify-between rounded-4xl w-full bg-[#164b3a]'>
                        <div className='Start bg-[#164b3a] rounded-full w-3 h-3'></div>
                        
                        {transport.stops.map((stop) => (
                            <>
                        <div key={stop} className='Destination border-3 bg-[#f5f8f2] border-[#164b3a] rounded-full w-3 h-3'></div>
                            </>
                        )) }
                        

                        <div className='Destination border-3 bg-amber-500 border-[#164b3a] rounded-full w-3 h-3'></div>
                    </div>
                </div>
                
                <div className='text-xs font-semibold text-zinc-500 flex items-center justify-between w-full gap-1'>
                    <h4>{route.from}</h4>
                    <h4>{route.to}</h4>
                </div>
                
                <div key={route.id} className='text-xs font-semibold text-zinc-500 flex items-center justify-start w-full gap-1'>
                 {transport.stops.map((stop) => (
                    <>
                <div key={route.id} className='text-xs font-semibold text-zinc-500 flex items-center justify-start w-auto gap-1'>
                    
                    <h4>{stop}</h4>
                   
                </div>
                
               </>
                     ))}
             </div>

                <div className='w-full flex items-center justify-between'>
                    <div className=' flex w-full items-center justify-start gap-3 lg:gap-8'>
                        <div className='flex flex-col items-center justify-center'>
                            <h1 className='font-semibold text-[#164b3a] text-xl lg:text-3xl md:text-2xl'>₹{transport.fare}</h1>
                            <h1 className='font-semibold text-zinc-600 text-xs md:text-sm'>approx.</h1>
                        </div>
                        <div className='flex flex-col items-center justify-center'>
                            <div className='flex gap-1 items-end justify-center'>
                            <h1 className='font-semibold text-[#164b3a] text-xl lg:text-3xl md:text-2xl'>{transport.time}</h1>
                            </div>
                            <h1 className='font-semibold text-zinc-600 text-xs md:text-sm'>estimate</h1>
                        </div>
                        <div className='flex flex-col items-center justify-center'>
                            <h1 className='font-semibold text-[#164b3a] text-xl lg:text-3xl md:text-2xl'>{transport.stops.length}</h1>
                            <h1 className='font-semibold text-zinc-600 text-xs md:text-sm'>stops</h1>
                        </div>
                    </div>

                    <button onClick={() => {
                        setTransportType(transport.transport);
                        setIsRouteDetails(true);
                        navigate('/routes/routeDetails');
                        setSessionExpired(false);
                    }} className='cursor-pointer hover:scale-98 w-auto px-3 py-1.5 border-2 rounded-xl border-[#164b3a] text-[#164b3a] text-sm md:text-md lg:text-lg font-semibold tracking-tight'>Details</button>
                </div>
            </div>
            
            </>
             ))}
             {!RouteId &&
             
             <div className='w-full h-screen text-sm font-semibold flex items-center justify-center tracking-tighter text-zinc-500'>
             <p>Search for routes.</p>
             </div>
             
             
             }
        </div>
        
    </div>
    </main>
     </>
     ))
           
 }
    
    
    </>
  )
}

export default MainBodyRoutes;