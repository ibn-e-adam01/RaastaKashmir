import React, { useContext } from 'react'
import { RouteContext } from '../../context/RouterContext';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleXmark, faExchange, faRoadCircleExclamation } from '@fortawesome/free-solid-svg-icons';

export const MapErrorComponent = () => {
    const {NoRouteAvailable, setNoRouteAvailable} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {FromInput, setFromInput} = useContext(RouteContext);
    const {ToInput, setToInput} = useContext(RouteContext);
    const {IsSameLocation, setIsSameLocation} = useContext(RouteContext);
    const navigate = useNavigate();
  return (
    <>
    
    <div className='w-auto h-screen flex items-center justify-center px-7 py-10'>
        <div className='w-auto h-auto bg-[#ffffff] rounded-xl flex flex-col items-center justify-start px-10 py-13 gap-5'>

            <div className='w-full flex items-center justify-center'>
            <div className='w-25 h-25 flex items-center justify-center bg-[#36f9bb2b] rounded-full'>
              <h1 className='text-[#164b3a] text-6xl font-serif font-bold'><FontAwesomeIcon icon={faCircleXmark} /></h1>
            </div>
            </div>

            <div className='flex items-center justify-center w-full'>
              <h1 className='text-[#164b3a] text-4xl font-serif tracking-tighter'>The map couldn't load</h1>
            </div>
            <div className='flex flex-col items-center justify-center w-full'>
              <p className='text-zinc-500 text-md font-semibold tracking-tighter'>Check your connection or go back to home.</p>
            </div>
            <div className='flex items-center justify-center w-full'>
                          <Link onClick={() => {
                            window.location.reload();
                          }} className='w-auto px-40 text-xl font-semibold tracking-tighter h-13 bg-[#164b3a] rounded-xl text-[#ffffff] flex items-center justtify-center'>Retry</Link>
                        </div>
                        <div className='flex items-center justify-center w-full'>
                          <Link to='/' onClick={() => {
                            setIsRouteDetails(false);
                            setNoRouteAvailable(false);
                          }} className='w-auto px-27 text-xl font-semibold tracking-tighter h-13 border-2 border-[#164b3a] rounded-xl text-[#164b3a] flex items-center justtify-center'>Go back to home</Link>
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
