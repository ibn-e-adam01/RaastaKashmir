import { createContext, useState } from "react";
//context lets you to share state vars amongs components at different level in component tree, when prop drilling isn't applicable!
export const RouteContext = createContext();
export const RouteProvider = ({children}) => {
    const [RouteId, setRouteId] = useState('');
    const [FromInput, setFromInput] = useState('');
    const [ToInput, setToInput] = useState('');
    const [TransportType, setTransportType] = useState('');
    const [RoutesPage, setRoutesPage] = useState(false);
    const [HomePage, setHomePage] = useState(true);
    const [Error, setError] = useState(false);
    const [FoundLocations, setFoundLocations] = useState([]);
    const [SavedRoutesVar, setSavedRoutesVar] = useState([]);
    const [SessionExpired, setSessionExpired] = useState(false);
    const [MapError, setMapError] = useState(false);
    const [NoRouteAvailable, setNoRouteAvailable] = useState(false);
    const [IsSameLocation, setIsSameLocation] = useState(false);
    const [IsRouteDetails, setIsRouteDetails] = useState(false);
    const [EstimatedDuration, setEstimatedDuration] = useState(0);
    const [ApproxDistance, setApproxDistance] = useState(0);
    const [Coordinates, setCoordinates] = useState({
        from: {
            lat: 34.0857, 
            lon: 74.8055
        },
        to: {
            lat: 32.73528,
            lon: 74.86167
        }
    });
    const [leafletCoordinates, setleafletCoordinates] = useState([]);
    const [UserLiveCoordinates, setUserLiveCoordinates] = useState([]);
    const [HideFooter, setHideFooter] = useState(false);
    const [IsMenuOpen, setIsMenuOpen] = useState(false);
    const [NoSavedRoute, setNoSavedRoute] = useState(false);
    const [SelectedType, setSelectedType] = useState('All');
    const [SortedBy, setSortedBy] = useState('recommended');
    const [IssueType, setIssueType] = useState('');
    const [IssueDes, setIssueDes] = useState('');
    const [Email, setEmail] = useState('');
    const [ContactName, setContactName] = useState('');
    const [ContactEmail, setContactEmail] = useState('');
    const [ContactSubject, setContactSubject] = useState('');
    const [ContactMessage, setContactMessage] = useState('');
    const [savedIds, setsavedIds] = useState(
        JSON.parse(localStorage.getItem("RouteId")) || []
    );

    return (
        <RouteContext.Provider value={{
            RouteId,
            setRouteId,
            FromInput, setFromInput,
            ToInput, setToInput,
            RoutesPage, setRoutesPage,
            HomePage, setHomePage,
            TransportType, setTransportType,
            Error, setError,
            MapError, setMapError,
            IsRouteDetails, setIsRouteDetails,
            NoRouteAvailable, setNoRouteAvailable,
            IsSameLocation, setIsSameLocation,
            Coordinates, setCoordinates,
            leafletCoordinates, setleafletCoordinates,
            SessionExpired, setSessionExpired,
            EstimatedDuration, setEstimatedDuration,
            ApproxDistance, setApproxDistance,
            UserLiveCoordinates, setUserLiveCoordinates,
            FoundLocations, setFoundLocations,
            HideFooter, setHideFooter,
            SavedRoutesVar, setSavedRoutesVar,
            IsMenuOpen, setIsMenuOpen,
            IssueType, setIssueType,
            IssueDes, setIssueDes,
            Email, setEmail,
            SelectedType, setSelectedType,
            SortedBy, setSortedBy,
            savedIds, setsavedIds,
            ContactEmail, setContactEmail,
            ContactMessage, setContactMessage,
            ContactName, setContactName,
            ContactSubject, setContactSubject,
            NoSavedRoute, setNoSavedRoute
        }}>
            {children}
        </RouteContext.Provider>
    );
};