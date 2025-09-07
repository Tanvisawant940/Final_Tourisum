import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import VisualLibrary from './Components/VisualLibrary'
import './App.css'
import Header from './Components/Header'
import FestivalCarousel from './Components/FestivalCarousel'
import { Route, Router, Routes } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import Pictures from './Pages/Pictures'
import Videos from './Pages/Videos'
import VirtualTour from './Pages/VirtualTour'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/pictures" element={<Pictures />} />
        <Route path="/videos" element={<Videos />} />
         <Route path="/virtual-tour" element={<VirtualTour />} />
      </Routes>
    </>
  )
}

export default App
