import React, { useContext, useEffect } from 'react'
import RouteMap from '../map/RouteMap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark, faClock, faHeart } from '@fortawesome/free-regular-svg-icons'
import { faHome, faCamera } from '@fortawesome/free-solid-svg-icons'
import Routes from '../../data/routes.json'
import { RouteContext } from '../../context/RouterContext'
import { Link, useNavigate } from 'react-router-dom'
import { faArrowLeft, faArrowRight, faBriefcase, faGraduationCap, faLocationDot, faScaleBalanced } from '@fortawesome/free-solid-svg-icons'
import ChinarLeaf from '../../assets/ChinarLeaf.jpeg'

const MainAbout = () => {

    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);

    useEffect(() => {
        setIsRouteDetails(true);
    },[])

  return (
    <>
        
            
       
    <div className='w-full gap-3 md:py-2 flex-col items-center justify-start h-auto pb-10 flex relative md:top-9 top-13'>
        <div className='flex relative shrink-0 h-60 2xl:h-120 items-center overflow-hidden w-full justify-between '>
            <img src="https://media.istockphoto.com/id/1323846766/photo/a-beautiful-view-of-dal-lake-in-winter-srinagar-kashmir-india.jpg?s=612x612&w=0&k=20&c=Dp3peie2t-jdLEmqe4W-DD09GACu2Cr-JjHHeB6rpBc=" className='absolute inset-0 w-full h-full' alt="KashmirLandscape" />
        <div className='flex flex-col px-7 h-60 2xl:h-120 items-start md:w-8/10 w-full bg-linear-to-r justify-center gap-1 from-[#f8f7f2] via-[#f8f7f2] to-transparent z-20'>
        <div className='flex items-center w-full justify-start gap-2'>
        <h1 className='md:text-5xl text-xl font-serif text-[#164b3a] '>—</h1>
        <h1 className='md:text-sm text-sm font-semibold tracking-wider text-[#164b3a] '>ABOUT RAASTAKASHMIR</h1>
        </div>
        <div className='flex flex-col items-start justify-center gap-2'>
        <h2 className='md:text-4xl text-3xl font-serif text-[#164b3a]'>Find Your Way Around Kashmir.</h2>
        <h2 className='text-sm font-semibold text-zinc-600 text-wrap'>RaastaKashmir is a local transport discovery app, designed to</h2>
        <h2 className='text-sm font-semibold text-zinc-600 text-wrap'>help you explore the valley with ease.</h2>
        <h1 className='md:text-5xl text-xl font-serif text-[#e99606] '>—</h1>
        </div>
        </div>

        </div>

        <div className='w-full h-auto flex flex-col justify-center items-center px-7'>

            <div className='w-full flex items-center justify-start'>
                <div className='xl:w-9/10 py-7 w-full md:py-6 px-7 flex lg:flex-row flex-col items-center justify-start gap-10 shadow-sm bg-[#ffffff] rounded-xl h-auto'>

                    <div className='lg:w-1/3 md:w-1/2 flex border-2 px-3 py-3 bg-[#f8f7f2] md:border-[#164b3a] flex-col items-start justify-center gap-1'>
                        <h1 className='text-2xl font-serif text-[#164b3a]'>What is RaastaKashmir?</h1>
                        <h2 className='text-sm font-semibold text-zinc-600 text-wrap'>It's a simple & reliable way to find routes, compare transport options and plan your journey across kashmir — by bus, sumo or shared taxi (Chevrolet Tavera).</h2>
                    </div>

                    <div className='BorderVertical lg:h-25 h-10 w-[0.17rem] bg-zinc-300 opacity-50'></div>
                    <div className='flex items-center justify-center flex-col'>
                        <div className='w-11 h-11 rounded-lg flex mb-1 items-center justify-center text-2xl text-[#164b3a] bg-[#b0f7e088]'>
                            <FontAwesomeIcon icon={faLocationDot} />
                        </div>
                        
                        <h5 className='text-md font-serif text-[#164b3a]'>Find Routes</h5>
                        <p className='text-xs font-semibold text-zinc-600 text-wrap'>From anywhere</p>
                        <p className='text-xs font-semibold text-zinc-600 text-wrap'>to anywhere</p>
                    </div>
                    <div className='BorderVertical lg:h-25 h-10 w-[0.17rem] bg-zinc-300 opacity-50'></div>
                    <div className='flex items-center justify-center flex-col'>
                        <div className='w-11 h-11 rounded-lg flex mb-1 items-center justify-center text-2xl text-[#164b3a] bg-[#b0f7e088]'>
                            <FontAwesomeIcon icon={faScaleBalanced} />
                        </div>
                        <h5 className='text-md font-serif text-[#164b3a]'>Compare Options</h5>
                        <p className='text-xs font-semibold text-zinc-600 text-wrap'>Bus, Sumo &</p>
                        <p className='text-xs font-semibold text-zinc-600 text-wrap'>Shared Taxis</p>
                    </div>
                    <div className='BorderVertical lg:h-25 h-10 w-[0.17rem] bg-zinc-300 opacity-50'></div>
                    <div className='flex items-center justify-center flex-col'>
                        <div className='w-11 h-11 rounded-lg flex mb-1 items-center justify-center text-2xl text-[#164b3a] bg-[#b0f7e088]'>
                            <FontAwesomeIcon icon={faClock} />
                        </div>
                        <h5 className='text-md font-serif text-[#164b3a]'>Know the Details</h5>
                        <p className='text-xs font-semibold text-zinc-600 text-wrap'>Stops, fare &</p>
                        <p className='text-xs font-semibold text-zinc-600 text-wrap'>travel time</p>
                    </div>
                    <div className='BorderVertical lg:h-25 h-10 w-[0.17rem] bg-zinc-300 opacity-50'></div>
                    <div className='flex items-center justify-center flex-col'>
                        <div className='w-11 h-11 rounded-lg flex mb-1 items-center justify-center text-2xl text-[#164b3a] bg-[#b0f7e088]'>
                            <FontAwesomeIcon icon={faBookmark} />
                        </div>
                        <h5 className='text-md font-serif text-[#164b3a]'>Save for Later</h5>
                        <p className='text-xs font-semibold text-zinc-600 text-wrap'>Your favourite</p>
                        <p className='text-xs font-semibold text-zinc-600 text-wrap'>routes, anytime</p>
                    </div>
                </div>
            </div>
        </div>



     <div className='flex lg:flex-row gap-9 md:gap-0 flex-col items-center w-full justify-center px-7'>
        <div className='flex flex-col w-full items-start justify-center gap-1 lg:w-6/10'>
        <div className='flex items-center w-full justify-start gap-2'>
        <h1 className='md:text-5xl text-xl font-serif text-[#164b3a] '>—</h1>
        <h1 className='md:text-xl lg:text-sm text-sm font-semibold tracking-wider text-[#164b3a] '>Who is it for?</h1>
        </div>
        <div className='flex flex-col items-start justify-center w-full gap-2'>
        <h2 className='lg:text-4xl md:text-5xl font-serif hidden md:flex text-[#164b3a]'>Built for Everyone</h2>
        <h2 className='lg:text-4xl md:text-5xl font-serif hidden md:flex text-[#164b3a]'>in Kashmir.</h2>
        <h2 className='text-4xl md:hidden flex font-serif text-[#164b3a]'>Built for Everyone in</h2>
        <h2 className='text-4xl md:hidden flex font-serif text-[#164b3a]'>Kashmir.</h2>
        <h2 className='lg:text-sm text-sm md:text-xl font-semibold text-zinc-600 text-wrap'>Whether you're a student, a daily commuter, a resident or</h2>
        <h2 className='lg:text-sm text-sm md:text-xl font-semibold text-zinc-600 text-wrap'>a tourist — RaastaKashmir is for you.</h2>
        </div>
        
        <Link to='/routes' onClick={() => {
            setIsRouteDetails(false);
        }} className='py-2 md:text-xl lg:text-md text-md mt-4 font-seimbold tracking-tighter px-5 bg-[#164b3a] text-zinc-100 rounded-4xl'>Explore Routes <FontAwesomeIcon icon={faArrowRight}/></Link>


        </div>
        <div className='lg:flex-row w-full flex-col flex lg:flex md:mt-8 items-center md:justify-center gap-3'>
        <div className='lg:w-3/10 w-full max-w-2xl gap-4 flex items-center justify-center'>
            <div className='w-50 h-40 lg:w-50 lg:h-40 md:w-full md:h-90 relative shrink-0 overflow-hidden rounded-2xl'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfKctmrYj14d5kMJ6DsUQTtuP-XJlXGfoV4I8Tn-yDZw&s=10" className='absolute inset-0 w-full h-full object-cover' alt="" />

            <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent'/>


            <div className='absolute bottom-0 z-10 p-4 px-6 text-white flex flex-col items-start justify-center'>
                <FontAwesomeIcon className='md:text-5xl lg:text-2xl text-2xl md:mb-2 lg:mb-0' icon={faGraduationCap} />
                <h2 className='text-lg lg:text-lg md:text-4xl font-serif'>Students</h2>
                <p className='text-xs lg:text-xs md:text-xl font-semibold tracking-wide text-zinc-200'>Reach your campus easily</p>
            </div>
            </div>
            
        </div>
        <div className='lg:w-3/10 w-full max-w-2xl gap-4 flex items-center justify-center'>
            <div className='w-50 h-40 lg:w-50 lg:h-40 md:w-full md:h-90 relative shrink-0 overflow-hidden rounded-2xl'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO_CSu3KLUIN0mlxtmF7mi9o6xNLx99RhE7BrZysq_kP74o6E6nPiYDgo&s=10" className='absolute inset-0 w-full h-full object-cover' alt="" />

            <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent'/>


            <div className='absolute bottom-0 z-10 p-4 px-6 text-white flex flex-col items-start justify-center'>
                <FontAwesomeIcon className='md:text-5xl lg:text-2xl text-2xl md:mb-2 lg:mb-0' icon={faBriefcase} />
                <h2 className='text-lg lg:text-lg md:text-4xl font-serif'>Commuters</h2>
                <p className='text-xs lg:text-xs md:text-xl font-semibold tracking-wide text-zinc-200'>Plan your daily travel</p>
            </div>
            </div>
            
        </div>
        <div className='lg:w-3/10 w-full max-w-2xl gap-4 flex items-center justify-center'>
            <div className='w-50 h-40 lg:w-50 lg:h-40 md:w-full md:h-90 relative shrink-0 overflow-hidden rounded-2xl'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaC4cxJmejNS-vGSTWAyIizMx5BOirl6tOX1cCjTHhrA&s=10" className='absolute inset-0 w-full h-full object-cover' alt="" />

            <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent'/>


            <div className='absolute bottom-0 z-10 p-4 px-6 text-white flex flex-col items-start justify-center'>
                <FontAwesomeIcon className='md:text-5xl lg:text-2xl text-2xl md:mb-2 lg:mb-0' icon={faHome} />
                <h2 className='text-lg lg:text-lg md:text-4xl font-serif'>Residents</h2>
                <p className='text-xs lg:text-xs md:text-xl font-semibold tracking-wide text-zinc-200'>Find routes in your area</p>
            </div>
            </div>
            
        </div>
        <div className='lg:w-3/10 w-full max-w-2xl gap-4 flex items-center justify-center'>
            <div className='w-50 h-40 lg:w-50 lg:h-40 md:w-full md:h-90 relative shrink-0 overflow-hidden rounded-2xl'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvAIRYGoAVxWjCRNY4EcPD0x2KmoYNP31tn5m8228N4qWDvPT8YdR2yYM-&s=10" className='absolute inset-0 w-full h-full object-cover' alt="" />

            <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent'/>


            <div className='absolute bottom-0 z-10 p-4 px-6 text-white flex flex-col items-start justify-center'>
                <FontAwesomeIcon className='md:text-5xl lg:text-2xl text-2xl md:mb-2 lg:mb-0' icon={faCamera} />
                <h2 className='text-lg lg:text-lg md:text-4xl font-serif'>Tourists</h2>
                <p className='text-xs lg:text-xs md:text-xl font-semibold tracking-wide text-zinc-200'>Explore the valley</p>
            </div>
            </div>
            
        </div>
        

        </div>
        </div>
        <div className='w-full flex items-center justify-center mt-6 md:px-3 px-7'>
            <div className='w-full h-26 flex items-center md:justify-between md:flex-row justify-center flex-col '>

                <div className='flex from-[#c4f3e4] py-4 rounded-xl md:via-[#c4f3e4]/70 via-[#c4f3e4]/30 to-transparent bg-linear-to-r from- items-center justify-start px-6 w-full gap-6'>
                <div className='md:w-17 md:flex hidden md:h-17 h-10 w-10 overflow-hidden'>
                    <img src={ChinarLeaf} className='w-full h-full object-cover' alt="" />
                </div>
                <div className='h-14 bg-[#164b3a] w-[0.1rem]'></div>

                <div className='w-full flex items-start flex-col justify-center'>

                    <h2 className='md:text-xl text-md font-serif text-[#164b3a]'>Our Mission</h2>
                    <p className='md:text-sm md:flex hidden font-semibold text-zinc-600 text-wrap'>To make local transport information in Kashmir accessible, simple and trustworthy —</p>
                    <p className='text-sm md:flex hidden font-semibold text-zinc-600 text-wrap'>so you can spend less time searching and more time exploring.</p>

                    <p className='text-xs font-semibold text-zinc-600 text-wrap md:hidden flex'>Spend less time searching & more time exploring.</p>

                </div>
                </div>

                <div className='w-4/10 hidden md:flex h-26 relative shrink-0 overflow-hidden  rounded-xl '>
                <img src="https://static.vecteezy.com/system/resources/previews/010/055/930/non_2x/mountain-landscape-nature-background-in-green-travel-adventure-illustration-vector.jpg" className='absolute inset-0 w-full h-full' alt="KashmirLandscape" style={{
                    WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 120%, black 100%)",
                    maskImage:
                    "linear-gradient(to right, transparent 0%, black 135%, black 100%)"
                }} />

            </div>
            

            </div>
        </div>
                      
    </div>

    </>
   
  )
}

export default MainAbout