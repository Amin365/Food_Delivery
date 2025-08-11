import React, { useState } from 'react'
import Header from '../../components/Header'
import Explore from '../../components/Explore'

const Home = () => {
    const[category,setCategory]=useState('All')
  return (
    <div>
      <Header/>
      <Explore category={category} setCategory={setCategory}/>
    </div>
  )
}

export default Home
