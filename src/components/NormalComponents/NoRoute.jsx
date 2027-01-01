import React, { useContext } from 'react'
import { RouteContext } from '../../context/RouterContext';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExchange, faRoadCircleExclamation } from '@fortawesome/free-solid-svg-icons';

export const NoRoute = () => {
    const {NoRouteAvailable, setNoRouteAvailable} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {FromInput, setFromInput} = useContext(RouteContext);
    const {ToInput, setToInput} = useContext(RouteContext);
    const {IsSameLocation, setIsSameLocation} = useContext(RouteContext);
    const navigate = useNavigate();
  return (
    <>
    
    <div className='w-auto relative md:top-15 top-74 h-auto flex items-center justify-center md:px-7 md:py-10'>
        <div className='md:w-full w-9/10 md:h-full h-auto bg-[#ffffff] rounded-xl flex flex-col items-center justify-start px-10 py-13 gap-5'>

            <div className='w-full flex items-center justify-center'>
            <div className='md:w-25 md:h-25 w-20 h-20 flex items-center justify-center bg-[#36f9bb2b] rounded-full'>
              <h1 className='text-[#164b3a] md:text-5xl text-3xl font-serif font-bold'>{NoRouteAvailable? <FontAwesomeIcon icon={faExchange}/> : <FontAwesomeIcon icon={faRoadCircleExclamation} />}</h1>
            </div>
            </div>

            <div className='flex items-center justify-start w-full'>
              <h1 className='text-[#164b3a] md:text-4xl text-xl font-serif tracking-tighter'>No route in our data yet</h1>
            </div>
            <div className='flex flex-col md:gap-0 gap-2 items-center justify-start w-full'>
              <p className='text-zinc-500 ms:text-md text-xs font-semibold tracking-tighter'>We have no demo route {FromInput && ToInput && `from ${FromInput} to ${ToInput}`}!</p>
              <p className='text-zinc-500 ms:text-md text-xs font-semibold tracking-tighter'>This does not mean that no transport runs there.</p>
            </div>
            <div className='flex items-center justify-center w-full'>
              <Link to='/' onClick={() => {
                setIsRouteDetails(false);
                setNoRouteAvailable(false);
                setFromInput('');
                setToInput('');
              }} className='md:w-auto w-full md:px-30 md:text-xl text-md font-semibold tracking-tighter md:h-13 h-10 bg-[#164b3a] rounded-xl text-[#ffffff] flex items-center justify-center'>Change search</Link>
            </div>
            {/* <div className='flex items-center justify-center w-full'>
              <Link to='/' onClick={() => {
                setIsRouteDetails(false);
              }} className='w-auto px-27 text-xl font-semibold tracking-tighter h-13 border-2 border-[#164b3a] rounded-xl text-[#164b3a] flex items-center justtify-center'>Go back to home</Link>
            </div> */}
            




        </div>
    </div>
    
    
    
    </>
  )
}
