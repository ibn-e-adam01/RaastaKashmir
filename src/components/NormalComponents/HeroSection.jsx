import React, { useContext } from 'react'
import DashedLine from '../../assets/DashedLine.png'
import SearchInputForm from '../search/SearchInputForm'
import { RouteContext } from '../../context/RouterContext';

const HeroSection = ({Routes, RoutesMatched, setRoutesMatched}) => {
  const {FromInput, setFromInput} = useContext(RouteContext); 
  const {ToInput, setToInput} = useContext(RouteContext);
  const {RoutesPage, setRoutesPage} = useContext(RouteContext);
  const {HomePage, setHomePage} = useContext(RouteContext);
  return (
    <>
    
    <section className='w-full md:px-0 px-8 md:static relative top-9 text-[#ffffff] h-60 flex flex-col items-center justify-center bg-[#164b3a]'>
      
        <div className='flex items-center justify-center flex-col gap-3'>
        <h1 className=' md:text-5xl text-3xl font-serif tracking-tighter'>Find Your Way Around Kashmir.</h1>
        <h1 className=' md:text-lg text-md text-zinc-300 tracking-tight'>Buses, sumos and shared taxis, with stops and fares in one place.</h1>
         <div className='lg:w-7/10 md:w-8/10 w-full flex items-center justify-center h-full object-cover'>
            <img src={DashedLine} alt="" />
        </div>
        </div>
       
       <SearchInputForm RoutesPage={RoutesPage} setRoutesPage={setRoutesPage} Routes={Routes} RoutesMatched={RoutesMatched} setRoutesMatched={setRoutesMatched}/>

    </section>
    
    </>
  )
}

export default HeroSection