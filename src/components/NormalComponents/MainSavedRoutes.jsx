import React, { useContext, useEffect } from 'react'
import RouteMap from '../map/RouteMap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as regularHeart } from '@fortawesome/free-regular-svg-icons'
import { faHeart  as solidHeart} from '@fortawesome/free-solid-svg-icons'
import Routes from '../../data/routes.json'
import { RouteContext } from '../../context/RouterContext'
import { Link, useNavigate } from 'react-router-dom'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'

const MainSavedRoutes = () => {
    
    const {RouteId, setRouteId} = useContext(RouteContext);
    const {savedIds, setsavedIds} = useContext(RouteContext);
    const {FromInput, setFromInput} = useContext(RouteContext);
    const {ToInput, setToInput} = useContext(RouteContext);
    const {TransportType, setTransportType} = useContext(RouteContext);
    const {Error, setError} = useContext(RouteContext);
    const {SessionExpired, setSessionExpired} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {EstimatedDuration, setEstimatedDuration} = useContext(RouteContext);
    const {ApproxDuration, setApproxDuration} = useContext(RouteContext);
    const {SavedRoutesVar, setSavedRoutesVar} = useContext(RouteContext);
    const {NoSavedRoute, setNoSavedRoute} = useContext(RouteContext);
    const navigate = useNavigate();
    let filteredRoute;
    let i;


    
    try{
        useEffect(() => {
        const storedIds = JSON.parse(localStorage.getItem("RouteId") || "[]");
        setIsRouteDetails(true);
        // console.log("Stored Ids are: \n", storedIds);
        // console.log(Routes);
        if(storedIds?.length > 0){
            setSavedRoutesVar(storedIds);
        } else {
            setSavedRoutesVar([]);
            setNoSavedRoute(true);
        }

        },[]);
        
        } catch {
            setSavedRoutesVar([]);
            setNoSavedRoute(true);
        }
    

  return (
    <>
        
            
       
    <div className='w-full gap-3 md:px-7 px-3 py-2 flex-col items-center justify-start h-auto pb-10 flex relative md:top-9 top-13'>
        <div className='w-full flex items-center px-1 justify-start'>
            <Link to='/routes' onClick={() => {
                setIsRouteDetails(false);
            }} className='text-zinc-500 font-semibold tracking-tighter'><FontAwesomeIcon icon={faArrowLeft}/> Back to routes</Link>
        </div>
        <div className='flex items-center w-full justify-between px-3'>
        <div className='flex flex-col items-start justify-center gap-1'>
        <h1 className='md:text-2xl text-xl font-serif text-[#164b3a] '>Saved Routes</h1>
        <div className='flex md:flex-row flex-col items-start md:items-center justify-center gap-2'>
        <h2 className='text-xs font-semibold text-zinc-600'>{SavedRoutesVar?.length} routes • stored in this browser</h2>
        </div>
        </div>
        <div className='md:flex hidden items-center justify-center gap-3'>

        <div className='md:text-sm text-xs font-semibold tracking-tighter border border-dashed text-[#4b3716] bg-[#b8740840] px-2 flex items-center justify-center rounded-md'><h2>Demonstration data</h2>
        </div>
        </div>
        </div>

        <div className='w-full h-auto flex items'>

            
                    <div className='w-full flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 items-center justify-start gap-x-3 gap-y-3'>
                        {SavedRoutesVar?.length > 0 &&

                        SavedRoutesVar.map(routeId => 

                            Routes.routes.map(EachRoute => (
                                EachRoute.transportOptions.filter(transport => 
                            transport.routeId.toLowerCase().includes(routeId.toLowerCase())).map(route => (
                          
                       
                        <>
                        <div key={route.routeId} className='TranportRoute flex px-5 gap-3 py-5 flex-col items-start justify-center rounded-xl bg-[#ffffff] border-2 border-[#e5e8e3] h-auto w-full'>
                            <div className='flex items-center justify-between w-full'>
                            <div className='flex w-full items-center justify-start gap-3'>
                                <div className={`text-xs font-semibold tracking-tighter border border-dashed ${route.transport == 'Bus'? ('text-[#164b3a] bg-[#bdf7e5]') : route.transport == 'Sumo'? ('text-[#164b3a] bg-[#bdf7e5]') : ('text-[#4b3716] bg-[#b8740840]')} px-2 flex items-center justify-center rounded-md`}><h2>{route.transport}</h2></div>
                                <div className={`text-xs font-semibold tracking-tighter border border-dashed ${route.transport == 'Bus'? ('text-[#164b3a] bg-[#bdf7e5]') : route.transport == 'Sumo'? ('text-[#164b3a] bg-[#bdf7e5]') : ('text-[#4b3716] bg-[#b8740840]')} px-2 flex items-center justify-center rounded-md`}><h2>{route.transport === 'Bus'? ('Lowest fare') : route.transport == 'Sumo'? ('Usually used') : ('Faster service')}</h2></div>
                            </div>
                            <button onClick={() => {

                    const updatedIds = savedIds.includes(routeId)? savedIds.filter(id =>
                        id !== routeId
                    ) : [...savedIds, routeId];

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
                }} className='w-auto'>
                                {savedIds.includes(routeId)?
                                <FontAwesomeIcon className='text-lg' icon={solidHeart}/> :
                                <FontAwesomeIcon className='text-lg' icon={regularHeart}/>
                                }
                            </button>
                            </div>
                            
                            <h2 className='text-md font-semibold tracking-tighter'>{EachRoute.from} - {EachRoute.to}</h2>
                           
                            <div className='w-full flex items-center justify-center'>
                                <div className='h-1 flex items-center justify-between rounded-4xl w-full bg-[#164b3a]'>
                                    <div className='Start bg-[#164b3a] rounded-full w-3 h-3'></div>
                                    
                                    {route.stops.map((stop) => (
                                        <>
                                    <div key={stop} className='Destination border-3 bg-[#f5f8f2] border-[#164b3a] rounded-full w-3 h-3'></div>
                                        </>
                                    )) }
                                    
            
                                    <div className='Destination border-3 bg-amber-500 border-[#164b3a] rounded-full w-3 h-3'></div>
                                </div>
                            </div>
                            
                            <div className='text-xs font-semibold text-zinc-500 flex items-center justify-between w-full gap-1'>
                                <h4>{EachRoute.from}</h4>
                                <h4>{EachRoute.to}</h4>
                            </div>
                          
                            
                            <div key={route.id} className='text-xs font-semibold text-zinc-500 flex items-center justify-start w-full gap-1'>
                             {route.stops.map((stop) => (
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
                                        <h1 className='font-semibold text-[#164b3a] text-xl lg:text-3xl md:text-2xl'>₹{route.fare}</h1>
                                        <h1 className='font-semibold text-zinc-600 text-xs md:text-sm'>approx.</h1>
                                    </div>
                                    <div className='flex flex-col items-center justify-center'>
                                        <div className='flex gap-1 items-end justify-center'>
                                        <h1 className='font-semibold text-[#164b3a] text-xl lg:text-3xl md:text-2xl'>{route.time}</h1>
                                        </div>
                                        <h1 className='font-semibold text-zinc-600 text-xs md:text-sm'>estimate</h1>
                                    </div>
                                    <div className='flex flex-col items-center justify-center'>
                                        <h1 className='font-semibold text-[#164b3a] text-xl lg:text-3xl md:text-2xl'>{route.stops.length}</h1>
                                        <h1 className='font-semibold text-zinc-600 text-xs md:text-sm'>stops</h1>
                                    </div>
                                </div>
            
                                <button onClick={() => {
                                    setTransportType(route.transport);
                                    setIsRouteDetails(true);
                                    navigate('/routes/routeDetails');
                                    setSessionExpired(false);
                                }} className='cursor-pointer hover:scale-98 w-auto px-3 py-1.5 border-2 rounded-xl border-[#164b3a] text-[#164b3a] text-sm md:text-md lg:text-lg font-semibold tracking-tight'>Details</button>
                            </div>
                        </div>
                        
                        </>

                        ))
                          ))
                        )}
                       
                         
                    </div>
                   

        </div>

             {SavedRoutesVar?.length === 0 || !SavedRoutesVar &&
                         
                         <div className='w-full h-screen text-sm font-semibold flex items-start md:py-0 py- justify-center tracking-tighter text-zinc-500'>
                         <p>No route saved.</p>
                         </div>
                         
                         
                         }
        
    </div>

    </>
   
  )
}

export default MainSavedRoutes