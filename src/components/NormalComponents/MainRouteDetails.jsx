import React, { useContext, useEffect } from 'react'
import RouteMap from '../map/RouteMap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-regular-svg-icons'
import Routes from '../../data/routes.json'
import { RouteContext } from '../../context/RouterContext'
import { Link, useNavigate } from 'react-router-dom'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'

const MainRouteDetails = () => {
    
    const {RouteId, setRouteId} = useContext(RouteContext);
    const {FromInput, setFromInput} = useContext(RouteContext);
    const {ToInput, setToInput} = useContext(RouteContext);
    const {TransportType, setTransportType} = useContext(RouteContext);
    const {Error, setError} = useContext(RouteContext);
    const {SessionExpired, setSessionExpired} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {EstimatedDuration, setEstimatedDuration} = useContext(RouteContext);
    const {ApproxDuration, setApproxDuration} = useContext(RouteContext);
    const navigate = useNavigate();
    let filteredRoute;
    let i;
    try{

    if(RouteId){
        // setSessionExpired(false);
        filteredRoute = RouteId? Routes.routes.filter((route) => (
        route.id.toLowerCase().includes(RouteId.toLowerCase()))) : [];

        // useEffect(() => {
        // console.log("This is filtered route: ", filteredRoute);
        // },[]); //REACT-HOOKS-RULES-VIOLATION => CAN'T CALL HOOKS INSIDE CONDITIONALS!!!
    } 
    
    // useEffect(() => {
        
    //     if(filteredRoute.length > 0){
    //         console.log("This is filtered route: ", filteredRoute);
    //         setError(false);
    //     }
    //     else {
    //     setError(true);
    //     }
    //     },[]);

    useEffect(() => {
        if(!RouteId || filteredRoute.length === 0){
        setSessionExpired(true);
        setIsRouteDetails(true);
        return;
    } setSessionExpired(false);
    setError(false);
    }, [RouteId]);
    
    } catch(error){
        setError(true);
    }
  return (
    <>
    {filteredRoute && filteredRoute.map((route) => (
        (() => {
            let i;
            if(TransportType == route.transportOptions[0].transport){
                i = 0;
            } else if (TransportType == route.transportOptions[1].transport){
                i = 1;
            } else if(TransportType == route.transportOptions[2].transport){
                i = 2;
            }
            
        return (
            <>
    <div key={route.id} className='w-full gap-3 px-7 py-2 flex-col items-center justify-start h-auto pb-10 flex relative top-13'>
        <div className='w-full flex items-center justify-start'>
            <Link to='/routes' onClick={() => {
                setIsRouteDetails(false);
            }} className='text-zinc-500 font-semibold tracking-tighter'><FontAwesomeIcon icon={faArrowLeft}/> Back to routes</Link>
        </div>
        <div className='flex items-center w-full justify-between'>
        <div className='flex flex-col items-start justify-center gap-1'>
        <h1 className='md:text-2xl text-xl font-serif text-[#164b3a] '>{route.from} - {route.to}</h1>
        <div className='flex md:flex-row flex-col items-start md:items-center justify-center gap-2'>
        <div className='md:text-sm text-xs font-semibold tracking-tighter border border-dashed text-[#4b3716] bg-[#b8740840] px-2 flex items-center justify-center rounded-md'><h2>Unverified demonstration data</h2>
        </div>
        <h2 className='text-xs font-semibold text-zinc-600'>Last checked: never (sample record)</h2>
        </div>
        </div>
        <div className='md:flex hidden items-center justify-center gap-3'>

        <div className='bg-[#164b3a] w-auto md:px-4 flex items-center justify-center py-2 border-2 border-[#e5e8e3] rounded-xl'>
        <h1 className='md:text-sm text-xs font-semibold text-[#ffffff] '><FontAwesomeIcon className='' icon={faHeart}/> Save route</h1>
        </div>
        </div>
        </div>

    
        <div className='w-full grid grid-cols-2  md:flex md:flex-row  items-center justify-start gap-3'>
                    
                    <div className='cursor-pointer hover:bg-[#f1f7f2] Route flex px-3 py-2 items-start justify-center flex-col rounded-xl bg-[#ffffff] border-2 border-[#e5e8e3] h-14 w-full'>
                        <h2 className='text-xs font-semibold tracking-tighter text-zinc-600'>Approx. fare</h2>
                        <h2 className='md:text-2xl text-md text-[#164b3a] font-bold tracking-tighter'>₹{route.transportOptions[i].fare}</h2>
                        
                    </div>
                    <div className='cursor-pointer hover:bg-[#f1f7f2] Route flex px-3 py-2 items-start justify-center flex-col rounded-xl bg-[#ffffff] border-2 border-[#e5e8e3] h-14 w-full'>
                        <h2 className='text-xs font-semibold tracking-tighter text-zinc-600'>Duration</h2>
                        <h2 className='md:text-2xl text-md text-[#164b3a] font-bold tracking-tighter'>~{route.transportOptions[i].time}</h2>
                        
                    </div>
                    <div className='cursor-pointer hover:bg-[#f1f7f2] Route flex px-3 py-2 items-start justify-center flex-col rounded-xl bg-[#ffffff] border-2 border-[#e5e8e3] h-14 w-full'>
                        <h2 className='text-xs font-semibold tracking-tighter text-zinc-600'>Stops</h2>
                        <h2 className='md:text-2xl text-md text-[#164b3a] font-bold tracking-tighter'>{route.transportOptions[i].stops.length} between</h2>
                        
                    </div>
                    <div className='cursor-pointer hover:bg-[#f1f7f2] Route flex px-3 py-2 items-start justify-center flex-col rounded-xl bg-[#ffffff] border-2 border-[#e5e8e3] h-15 w-full'>
                        <h2 className='text-xs font-semibold tracking-tighter text-zinc-600'>Transport</h2>
                        <h2 className='md:text-2xl text-md text-[#164b3a] font-bold tracking-tighter'>{route.transportOptions[i].transport}</h2>
                    </div>                    
                </div>
                
                <div className='w-full h-screen relative top-25 md:static flex md:flex-row flex-col items-start justify-center md:gap-5 gap-3'>
                    <div className='md:w-1/2 w-full px-7 py-7 md:bg-[#ffffff] md:h-7/10 lg:h-9/10 xl:h-7/10 2xl:h-4/10 rounded-xl flex items-center justify-center'>
                    <div className='w-2/10 h-full'>
                        <div className='h-full flex flex-col items-center justify-between rounded-4xl w-1 bg-[#164b3a]'>
                        <div className='Start bg-[#164b3a] rounded-full w-3 h-3'></div>
                        {route.transportOptions[i].stops.map((stop) => (
                            <>
                        <div className='Intermediate border-3 bg-[#f5f8f2] border-[#164b3a] rounded-full w-3 h-3'></div>
                            </>
                        )) }
                        
                        <div className='Destination border-3 bg-amber-500 border-[#164b3a] rounded-full w-3 h-3'></div>


                    </div>
                    </div>
                        <div className='w-full flex flex-col h-full  justify-between items-start'>
                            
                         
                        <div className='flex flex-col items-start justify-center'>
                            <h1 className='md:text-xl text-md font-semibold tracking-tighter'>{route.from}</h1>
                            <h1 className='text-xs text-zinc-600 font-semibold tracking-tighter'>Board here</h1>
                        </div>


                        {route.transportOptions[i].stops.map((stop) => (
                        <div className='flex flex-col items-start justify-center'>
                            <h1 className='md:text-xl text-md font-semibold tracking-tighter'>{stop}</h1>
                            <h1 className='text-xs text-zinc-600 font-semibold tracking-tighter'>Intermediate stop</h1>
                        </div>
                       )) }
                       
                        <div className='flex flex-col items-start justify-center'>
                            <h1 className='md:text-xl text-md font-semibold tracking-tighter'>{route.to}</h1>
                            <h1 className='text-xs text-zinc-600 font-semibold tracking-tighter'>Get off here</h1>
                        </div>

                        
                        </div>
                

                    </div>
                    
                        <div className='w-full relative z-0 gap-3 rounded-xl h-full flex flex-col items-center justify-start'>

                            
                            <RouteMap /> 
                            
                       <div className='w-full flex md:flex-row flex-col h-auto items-center justify-center gap-3'>
                            <div className='lg:w-4/10 w-full h-full py-5 px-5 bg-[#063d2b] text-[#ffffff] rounded-xl flex flex-col items-start justify-start gap-1'>
                            
                             <h1 className='tracking-tighter font-semibold text-sm md:text-md'>Route Driving Details</h1>
                             {ApproxDuration &&
                             <h3 className='tracking-tighter font-semibold text-xs md:text-sm text-zinc-100'>• Approx. Distance: {ApproxDuration}km</h3>
                             }
                             {EstimatedDuration &&
                             <h3 className='tracking-tighter font-semibold text-xs md:text-sm text-zinc-100'>• Estimated Duration: {Math.round(EstimatedDuration)}min/h</h3>
                            }

                            {!EstimatedDuration && !ApproxDuration &&
                            
                                <h3 className='tracking-tighter font-semibold text-sm text-zinc-600'>• No data available.</h3>
                            
                            }
                            </div>

                            <div className='w-full h-full py-3 px-5 mb-4 bg-[#ffffff] rounded-xl flex flex-col items-start justify-center gap-1'>
                            
                             <h1 className='tracking-tighter font-semibold text-md'>Travel notes</h1>
                             <h3 className='tracking-tighter font-semibold text-xs text-zinc-600'>• Confirm the destination with the conductor before boarding.</h3>
                             <h3 className='tracking-tighter font-semibold text-xs text-zinc-600'>• Keep small nottes and coins ready.</h3>
                             <h3 className='tracking-tighter font-semibold text-xs text-zinc-600'>• Expect delays at peak hours, in snow or during road restrictions.</h3>
                            
                            </div>
                        
                        </div>

                       </div>
                </div>
    </div>

    </>
            )})()
    ))}
    </>
  )
}

export default MainRouteDetails