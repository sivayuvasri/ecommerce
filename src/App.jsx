import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import AboutUs from './Components/About/AboutUs'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/yuvas" element={<Navbar/>} />                         
         <Route path="/about" element={<AboutUs/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
