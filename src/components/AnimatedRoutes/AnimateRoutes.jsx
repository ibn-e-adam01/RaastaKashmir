import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import RouteDetail from '../../pages/RouteDetail'
import { Home } from '../../pages/Home'
import RoutesInfo from '../../pages/RoutesInfo'
import PageTransition from './PageTransition'
import SavedRoutes from '../../pages/SavedRoutes'
import About from '../../pages/About'
import ReportAnIssue from '../../pages/ReportAnIssue'
import Contact from '../../pages/Contact'

const AnimateRoutes = () => {
    const location = useLocation();
    let savedIds = [];
  return (
    <>

    <Routes location={location} key={location.pathname}>
        <Route path='/' element={<Home />}/>
        <Route path='/routes' element={<RoutesInfo />}/>
        <Route path='/routes/routeDetails/' element={<RouteDetail />}/>
        <Route path='/routes/savedRoutes' element={<SavedRoutes />}/>
        <Route path='/aboutRaastaKashmir' element={<About />}/>
        <Route path='/feedback/reportAnIssue' element={<ReportAnIssue />}/>
        <Route path='/reach-out-to-us' element={<Contact />}/>
    </Routes>

     <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}/>
    </AnimatePresence>
    
    
    </>
  )
}

export default AnimateRoutes