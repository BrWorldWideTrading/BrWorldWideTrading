import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import About from './components/about/about'
import Products from './components/products/products'
import GlobalNetwork from './components/globalnetwork/globalnetwork'
import Contact from './components/contact/contact'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Products />} />
        <Route path='/network' element={<GlobalNetwork />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      
    </div>)
}

export default App