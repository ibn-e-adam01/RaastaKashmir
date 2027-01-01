import React, { useContext } from 'react'
import { RouteContext } from '../../context/RouterContext';
import { Link } from 'react-router-dom';

export const ErrorMsg = () => {
    const {Error, setError} = useContext(RouteContext);
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {SessionExpired, setSessionExpired} = useContext(RouteContext);
    const {NoSavedRoute, setNoSavedRoute} = useContext(RouteContext);
  return (
    <>
    
    <div className='md:w-auto w-full md:h-screen h-auto flex md:static relative top-10 items-center justify-center px-7 py-10'>
        <div className='md:w-auto w-full h-auto bg-[#ffffff] rounded-xl flex flex-col items-center justify-start px-10 py-13 gap-5'>

            <div className='w-full flex items-center justify-center'>
            <div className='w-25 h-25 flex items-center justify-center bg-[#36f9bb2b] rounded-full'>
              <h1 className='text-[#164b3a] text-5xl font-serif font-bold'>!</h1>
            </div>
            </div>

            <div className='flex items-center justify-center w-full'>
              <h1 className='text-[#164b3a] md:text-4xl text-2xl font-serif tracking-tighter'>{SessionExpired == true? 'Session Expired' : NoSavedRoute == true? 'No Saved Route Yet' : 'Something went wrong'}</h1>
            </div>
            <div className='flex items-center justify-center w-full'>
              <p className='text-zinc-500 text-md font-semibold tracking-tighter'>{SessionExpired == true? '' : NoSavedRoute == true? "You haven't saved any route yet." : 'Check your connection or go back to home.'}</p>
            </div>
            {SessionExpired == true? (
              <div className='flex items-center justify-center w-full'>
              <Link to='/' onClick={() => {
                setIsRouteDetails(false);
              }} className='md:w-auto w-full md:px-20 md:text-xl font-semibold tracking-tighter md:h-13 h-10 bg-[#164b3a] rounded-xl text-[#ffffff] flex items-center justify-center'>Go back to home</Link>
            </div>
            ) : NoSavedRoute == true? (
            <div className='flex items-center justify-center w-full'>
              <Link to='/routes' onClick={() => {
                setIsRouteDetails(false);
              }} className='md:w-auto w-full md:px-20 md:text-xl font-semibold tracking-tighter md:h-13 h-10 bg-[#164b3a] rounded-xl text-[#ffffff] flex items-center justify-center'>Go to Routes</Link>
            </div>
          ) : (<>
            
              <div className='flex items-center justify-center w-full'>
              <Link onClick={() => {
                window.location.reload();
              }} className='w-auto px-40 text-xl font-semibold tracking-tighter h-13 bg-[#164b3a] rounded-xl text-[#ffffff] flex items-center justify-center'>Retry</Link>
            </div>
            <div className='flex items-center justify-center w-full'>
              <Link to='/' onClick={() => {
                setIsRouteDetails(false);
              }} className='w-auto px-27 text-xl font-semibold tracking-tighter h-13 border-2 border-[#164b3a] rounded-xl text-[#164b3a] flex items-center justify-center'>Go back to home</Link>
            </div>
            </>
            )}
            




        </div>
    </div>
    
    
    
    </>
  )
}
