
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Home from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import PlaceOder from './Pages/Place Oder/PlaceOder'
import Footer from './Components/Footer/Footer'
import { useState } from 'react'
import LogInPopup from './Components/LogInPopup/LogInPopup'

function App() {

  const [showLogin, setShowLogin] = useState(false)
  return (
    <> 
    {
      showLogin ? <LogInPopup setShowLogin={setShowLogin} /> : <> </> 
    }
    <div className='app'>
    <Navbar   setShowLogin={setShowLogin } />
    <Routes> 
      <Route  path='/' element={<Home/>}/>
      <Route  path='/Cart' element={<Cart/>}/>
      <Route  path='/Order' element={<PlaceOder/>}/>
    </Routes>
    </div>
    <Footer/>
    </>
    
  )
}

export default App
