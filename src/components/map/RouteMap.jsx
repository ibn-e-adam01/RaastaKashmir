import React, { useContext, useEffect } from 'react'
import {MapContainer, TileLayer, Marker, Popup, Polyline, useMap} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import axios from 'axios'
import { RouteContext } from '../../context/RouterContext'

const RouteMap = () => {
    const {FromInput, setFromInput} = useContext(RouteContext);
    const {ToInput, setToInput} = useContext(RouteContext);
    const {Coordinates, setCoordinates} = useContext(RouteContext);
    const {EstimatedDuration, setEstimatedDuration} = useContext(RouteContext);
    const {ApproxDistance, setApproxDistance} = useContext(RouteContext);
    const {leafletCoordinates, setleafletCoordinates} = useContext(RouteContext);
    const {Error, setError} = useContext(RouteContext);
    const url1 = "https://nominatim.openstreetmap.org/search";
    
    const getCoordinatesAndGeometry = async () => {
        const resFrom = await axios.get(url1, {
        params: {
            q: FromInput,
            format: 'jsonv2',
            limit: 1
        }
        })
        const resTo = await axios.get(url1, {
        params: {
            q: ToInput,
            format: 'jsonv2',
            limit: 1
        }
        })
        // console.log(resFrom.data); //working!
        // console.log(resTo.data); //working!

        setCoordinates({
            from: {
                lat: resFrom.data[0].lat,
                lon: resFrom.data[0].lon
            },
            to: {
                lat: resTo.data[0].lat,
                lon: resTo.data[0].lon
            }
        });

        const url2 = `https://router.project-osrm.org/route/v1/driving/${resFrom.data[0].lon},${resFrom.data[0].lat};${resTo.data[0].lon},${resTo.data[0].lat}?overview=full&geometries=geojson`;


        const res = await axios.get(url2);

        // console.log("You Map Geometry is: \n",res.data);

        setApproxDistance((res.data.routes[0].distance)/1000);
        setEstimatedDuration((res.data.routes[0].duration)/60);

        let leafletCoordinates = res.data.routes[0].geometry.coordinates.map(
            ([lon, lat]) => [lat, lon]);

        // console.log("Leaflet Coordinates are: \n", leafletCoordinates);

        return leafletCoordinates;
    }

    // console.log(Coordinates); //null
    // console.log("Leaflet Coordinates outside are: \n",leafletCoordinates); //undefined  
   
    
        let result;
        useEffect(() => {
            const getResult = async () => {
            result = await getCoordinatesAndGeometry();
            setleafletCoordinates(result);
            // console.log('The result is: \n', result);
         }
        
        getResult(); //leafletCoordinates
        // console.log("The result outside is: \n", result); //undefined
        // console.log(leafletCoordinates); //null
        },[]);
        

        // useEffect(() => {
        //     console.log("The updated coordinates are: \n", leafletCoordinates);
        // },[leafletCoordinates]);


    function FitBounds({coordinates}){
        const map = useMap();

        useEffect(() => {
            if(coordinates.length > 0){
                map.fitBounds(coordinates);
            }
            
        },[coordinates, map]);
   
        return null;
    }

    // useEffect(() => {
    //     console.log("Coordinates are: \n", Coordinates);
    // },[]);
        
    
    
  return (
    <MapContainer center={Coordinates.from} zoom={10} style={{height: '450px', width: '100%'}}>

        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'/>

        <Marker position={Coordinates.from}>
            <Popup>{FromInput}</Popup>
        </Marker>

        <Marker position={Coordinates.to}>
            <Popup>{ToInput}</Popup>
        </Marker>

        {leafletCoordinates.length > 0 &&
        <>
        <Polyline positions={leafletCoordinates} pathOptions={{
            color: "#287A5B",
            weight: 5
        }}/>

        <FitBounds coordinates={leafletCoordinates}/>
        </>
        }

    </MapContainer>
  );
}

export default RouteMap