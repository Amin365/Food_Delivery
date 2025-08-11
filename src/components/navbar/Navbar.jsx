import React, { useState } from 'react'
import { assets } from '../../assets/frontend_assets/assets'

const Navbar = () => {
  const[menu,setmenu]=useState('menu')

  return (
    <div className=' flex justify-between items-center mt-4 max-w-7xl mx-auto mb-8 mt-7'>
    <h1 className='text-3xl font-bold text-orange-500'>Food Delivery</h1>
    <ul className='md:flex hidden gap-10 text-gray-800 capitalize text-xl font-bold '>
        <li onClick={()=>setmenu('home')} className={`${menu==='home'?'border-b-2 border-green-600':''} cursor-pointer`}>home</li>
        <li onClick={()=>setmenu('menu')}  className={`${menu==='menu'?'border-b-2 border-green-600':''} cursor-pointer`} >menu</li>
        <li onClick={()=>setmenu('mobile-app')}  className={`${menu==='mobile-app'?'border-b-2 border-green-600':''} cursor-pointer`}>mobile app</li>
        <li onClick={()=>setmenu('contact')}  className={`${menu==='contact'?'border-b-2 border-green-600':''} cursor-pointer`}>contact</li>
    </ul>
    <div className='md:flex hidden  items-center gap-10'>
        <img src={assets.search_icon}/>
        <div className='relative'>
        <img src={assets.basket_icon}/>
        {/* dott */}
        <div className='absolute w-3 h-3 rounded-full bg-amber-600 top-[-8px] right-[-8px] '></div>
        
        </div>
        <button className='text-base px-6 py-1 rounded-full bg-transparent text-gray-400 border'>sign in </button>
    </div>
      
    </div>
  )
}

export default Navbar
