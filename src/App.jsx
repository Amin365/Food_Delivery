import React from 'react'
import Navbar from './components/navbar/Navbar'
import { Route, Routes } from 'react-router'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import Order from './pages/PlaceOrder/Order'



const App = () => {
  return (
    <div className='mt-5'>
    <Navbar/>
    

    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/cart' element={<Cart/>} />
    <Route path='/order' element={<Order/>}/>


    </Routes>
      
    </div>
  )
}

export default App
