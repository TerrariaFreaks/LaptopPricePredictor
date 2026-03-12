import './App.css'
import { useState } from 'react'
import LaptopPricePredictor from './LaptopPricePredictor.jsx'
import Footer from './Footer.jsx'

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
  <LaptopPricePredictor />
  <Footer />
    </div>
  )
}

export default App
