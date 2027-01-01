import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RouteProvider } from './context/RouterContext'
import AnimateRoutes from './components/AnimatedRoutes/AnimateRoutes'

createRoot(document.getElementById('root')).render(
  <RouteProvider>
  <BrowserRouter>
      <AnimateRoutes />
  </BrowserRouter>
  </RouteProvider>
)
