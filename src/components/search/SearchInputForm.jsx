import { faExchange, faLocationCrosshairs, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useRef, useState } from 'react'
import Locations from '../../data/locations.json'
import Routes from '../../data/routes.json'
import { RouteContext } from '../../context/RouterContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const APIKEY = import.meta.env.VITE_GEOAPIFY_APIKEY;

const SearchInputForm = (RoutesMatched, setRoutesMatched) => {
    const [DropOpen, setDropOpen] = useState(false);
    const [FromDropOpen, setFromDropOpen] = useState(false);
    const [ToDropOpen, setToDropOpen] = useState(false);
    const [NotFound, setNotFound] = useState(false);
    const [ErrorMinorFrom, setErrorMinorFrom] = useState(false);
    const [ErrorMinorTo, setErrorMinorTo] = useState(false);
    const {FromInput, setFromInput} = useContext(RouteContext); 
    const {ToInput, setToInput} = useContext(RouteContext); 
    const {RoutesPage, setRoutesPage} = useContext(RouteContext); 
    const {HomePage, setHomePage} = useContext(RouteContext); 
    const {RouteId, setRouteId} = useContext(RouteContext); 
    const {NoRouteAvailable, setNoRouteAvailable} = useContext(RouteContext); 
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext); 
    const {IsSameLocation, setIsSameLocation} = useContext(RouteContext); 
    const {FoundLocations, setFoundLocations} = useContext(RouteContext); 
    const {UserLiveCoordinates, setUserLiveCoordinates} = useContext(RouteContext); 

    const navigate = useNavigate();

    const filteredRoute = Routes.routes.filter(route => 
            route.from.toLowerCase().includes(FromInput.toLowerCase()) &&
            route.to.toLowerCase().includes(ToInput.toLowerCase())
        )

    const filteredLocations = Locations.filter(location =>
                    location.name.toLowerCase().includes(`${FromDropOpen? `${FromInput}` : `${ToInput}`}`.toLowerCase()));

    const searchLocations = async (query) => {
        try{
        //     const res = await axios.get("https://photon.komoot.io/api", {
        //         params: {
        //             q: query,
        //             limit: 7,
        //             lang: "en",
        //             bbox: "73.5,32.0,75.5,35.5"
        //         }
        //     }
        // );

        const response = await axios.get(`https://api.geoapify.com/v1/geocode/autocomplete?text=${query}&apiKey=${APIKEY}&limit=5&lang=en&filter=countrycode:in|rect:73.5,32.2,76.9,35.5`);

        if(response?.data){
            console.log(response.data.features);
            setFoundLocations(response?.data?.features || []);
        } else {
            setFoundLocations([]);
        }
        } catch (error) {
            setFoundLocations([]);
        }
            
        }

  return (
    <>
    
    {Routes.routes.map((route) => (
    <form key={route.id} onSubmit={(e) => {
        
    try{
        e.preventDefault();
        // console.log(Routes.routes);
        if(FromInput == '' && ToInput == ''){
            setErrorMinorTo(true);
            setErrorMinorFrom(true);
        } else if(FromInput == '') {
            setErrorMinorFrom(true);
        } else if (ToInput == ''){
            setErrorMinorTo(true);
        } else if(FromInput == ToInput){
            setIsSameLocation(true);
            setErrorMinorTo(true);  
            setErrorMinorFrom(true);  
        } else {
        if(filteredRoute){
            setIsSameLocation(false);
            // console.log(filteredRoute[0].from);
            // console.log(FromInput);
            // console.log(filteredRoute[0].to);
            // console.log(filteredRoute[0].id);
            // console.log(ToInput);
            // console.log(filteredRoute);
            setRoutesPage(true);
            navigate('/routes');
            setRouteId(filteredRoute[0].id);
            setNoRouteAvailable(false);
            setHomePage(false);
            setFromDropOpen(false);
            setToDropOpen(false);
            setDropOpen(false);
        }
        
        }
    } catch (err) {
        setNoRouteAvailable(true);
        setFromDropOpen(false);
        setToDropOpen(false);
        setDropOpen(false);
    }
       

        // if(route.from == FromInput && route.to == ToInput){
        //     setNotFound(false);

        // }
    }} className='w-full text-sm absolute md:top-66 top-52 flex flex-col font-semibold items-center justify-center'>
        <div className='lg:w-8/10 w-9/10 flex items-center justify-center flex-col'>
        <div className='w-full rounded-xl px-3 py-3 text-[#000000] bg-[#ffffff] h-auto md:flex-row flex-col flex items-center justify-center gap-3'>
        <div className={`border-2 px-3 md:py-1.5 py-1 ${ErrorMinorFrom? 'border-red-700' : 'border-[#e5e8e3]'} rounded-lg w-full flex flex-col items-start justify-center`}>
            <h3 className='text-zinc-500 text-xs'>From</h3>
            <input onChange={(e) => {
                setFromInput(e.target.value);
                if(e.target.value != ''){
                    setDropOpen(true);
                    setFromDropOpen(true);
                    setToDropOpen(false);
                    setErrorMinorFrom(false);
                    searchLocations(e.target.value);
                }
                else {
                    setDropOpen(false);
                    setFromDropOpen(false);
                }
                
            }} className='w-full outline-none' value={FromInput} type="text" placeholder='Choose a starting point'/>
        </div>
        <div className=''>
        <button type='button' onClick={() => {
            setFromInput(ToInput);
            setToInput(FromInput);

            // console.log("FromInput is: ", FromInput);
            // console.log("ToInput is: ", ToInput);
        }} className='hover:scale-98 cursor-pointer w-11 h-11 border-2 border-[#e5e8e3] rounded-full'>
            <FontAwesomeIcon className='text-[#164b3a] text-md md:rotate-0 rotate-90' icon={faExchange}/>
        </button>
        </div>

        <div className={`border-2 px-3 md:py-1.5 py-1 ${ErrorMinorTo? 'border-red-700' : 'border-[#e5e8e3]'} rounded-lg w-full flex flex-col items-start justify-center`}>
            <h3 className='text-zinc-500 text-xs'>To</h3>
            <input onChange={(e) => {
                setToInput(e.target.value);
                if(e.target.value != ''){
                    setDropOpen(true);
                    setFromDropOpen(false);
                    setToDropOpen(true);
                    setErrorMinorTo(false);
                    searchLocations(e.target.value);
                }
                else {
                    setDropOpen(false);
                    setToDropOpen(false);
                }
            }} value={ToInput} className='w-full outline-none' type="text" placeholder='Choose a destination'/>
        </div>

        <div className='lg:w-3/10 md:w-4/10 md:mt-0 mt-3 w-full'>
        <button className=' w-full md:text-base text-xs cursor-pointer py-2 text-white bg-[#164b3a] rounded-lg'>
            Find routes
        </button>
        </div>
        </div>
        <div className='w-full text-md px-3 mt-2 font-normal flex items-center justify-start'>
            <button onClick={() => {
                navigator.geolocation.getCurrentPosition(
                    position => {
                        const lat = position.coords.latitude;
                        const lon = position.coords.longitude;
                        // console.log(lat, lon);
                        // console.log(position.coords.accuracy);
                        setUserLiveCoordinates({
                            liveLocation: {
                            lat: lat,
                            lon: lon
                        }});

                        const url = "https://nominatim.openstreetmap.org/reverse"
                        const getLocationName = async () => {
                        const res = await axios.get(url, {
                             params : {
                                lat,
                                lon,
                                format: 'jsonv2'
                              }
                          })

                        //   console.log("Nominatim response reverse is: \n",res?.data);
                          setFromInput(res?.data.address.village);
                        }  
                        
                        getLocationName();
                    },
                    (error) => {
                        console.log(error.message);
                    }
                )
            }} type='button' className='flex text-zinc-900 items-center justify-center text-md px-1.5 cursor-pointer border-2 rounded-xl'><FontAwesomeIcon icon={faLocationCrosshairs} /> <h1>Use my current location</h1> </button>
        </div>

        {DropOpen &&
        <div className={`DropDownSuggestions md:px-0 md:relative md:top-3 z-60 flex items-start ${FromDropOpen? 'justify-start top-20 px-7 absolute' : 'justify-end top-62 px-7 absolute'} w-full h-70`}>
            
            <div className='DropDown overflow-y-auto inset-y-0 text-zinc-900 rounded-xl bg-[#ffffff] max-h-55 flex flex-col border-2 border-[#e5e8e3] items-start justify-center w-full md:w-3/10'>

            {/* {filteredLocations.length > 0? (
            DropOpen && filteredLocations.map((location) => (
                        
                <div key={location.id} onClick={(e) => {
                    setDropOpen(false);
                    if(FromDropOpen == true){
                        setFromDropOpen(false);
                        setFromInput(location.name);
                    } else {
                        setToDropOpen(false);
                        setToInput(location.name);
                    }
                }} className='suggestion cursor-pointer hover:bg-[#f8f7f2] px-3 py-1.5 w-full h-15 rounded-xl hover:border-2 border-[#e5e8e3]'>
                    <div className='flex items-center justify-between w-full'>
                        <h1 className='md:text-lg text-md font-semibold tracking-tighter'>{location.name}</h1>
                        <h3 className='text-xs text-zinc-500 tracking-tighter'>{location.category}</h3>
                    </div>
                    <div className='flex items-center justify-start w-full'>
                        <h3 className='text-xs text-zinc-500 tracking-tighter'>{location.district}</h3>
                        
                        <h3 className='text-xs text-zinc-500 tracking-tighter'>, {location.aliases}</h3>
                   
                    </div>
                </div>
               
          
                )) */}
            { FoundLocations?.length > 0? (
                DropOpen && FoundLocations.map((location) => (
                        
                <div key={location.properties.place_id} onClick={(e) => {
                    setDropOpen(false);
                    if(FromDropOpen == true){
                        setFromDropOpen(false);
                        setFromInput(location.properties.name);
                    } else {
                        setToDropOpen(false);
                        setToInput(location.properties.name);
                    }
                }} className='suggestion cursor-pointer hover:bg-[#f8f7f2] px-3 py-1.5 w-full h-15 rounded-xl hover:border-2 border-[#e5e8e3]'>
                    <div className='flex items-center justify-between w-full'>
                        <h1 className='md:text-lg text-md font-semibold tracking-tighter'>{location.properties.name}</h1>
                        <h3 className='text-xs text-zinc-500 tracking-tighter'>{location.properties.category}</h3>
                    </div>
                    <div className='flex items-center justify-start w-full'>
                        <h3 className='text-xs text-zinc-500 tracking-tighter'>{location.properties.city}</h3>
                        
                        <h3 className='text-xs text-zinc-500 tracking-tighter'>, {location.properties.county_district}</h3>
                   
                    </div>
                </div>
                ))
            ) : 
                DropOpen && FoundLocations.filter(location => 
                        !location.name.toLowerCase().includes(`${FromDropOpen? `${FromInput}` : `${ToInput}`}`.toLowerCase())
                    ) && 
                        
                    (<div className='w-full py-1.5 text-sm flex items-center justify-start px-5 text-zinc-500'>
                        <p>No '{FromDropOpen? FromInput : ToInput}' location found.</p>
                    </div>)
                    
                
            }

                {/* {FromDropOpen && FromInput && !Locations.filter(location => 
                    location.name.toLowerCase().includes(FromInput.toLowerCase())).map(() => (

                        <div className='w-full flex items-center justify-start text-zinc-500'>
                            No results matched.
                        </div>
                    
                ))} */}
            </div>
          
           
            
       </div>
         }
       
      

        </div>
        
       
       
    </form>
    ))}
    
    
    
    </>
  )
}

export default SearchInputForm