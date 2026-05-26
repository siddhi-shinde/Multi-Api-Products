import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes, } from 'react-router-dom'
import Navbar from './components/Navbar'
import Products from './pages/Products'
import Recipies from './pages/Recipies'


function App() {

  return (
    <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Products />} />
          <Route path='/recipe' element={<Recipies />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App