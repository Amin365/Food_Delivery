import React from 'react'

const Header = () => {
  return (
    <div>
      <header className="relative h-[80vh] bg-[url('/header_img.png')] bg-cover bg-center bg-no-repeat flex items-center justify-center">
      
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60"></div>

      {/* Content */}
      <div className="relative text-center max-w-2xl px-6 space-y-6">
        <h2 className="text-white text-4xl sm:text-6xl font-extrabold leading-tight drop-shadow-lg">
          Order Your <span className="text-red-500">Favorite Food</span> Here
        </h2>
        <p className="text-white text-base sm:text-xl leading-relaxed ">
          Enjoy fresh, delicious meals delivered straight to your door. 
          From savory dishes to sweet treats and refreshing drinks, we have something for every craving. 
          Order now and indulge without leaving home.
        </p>
        <div className='group'>
            <button className="border-4 text-white py-4 px-8 rounded-full text-xl font-bold shadow-lg   group-hover:border-red-500 transition-all duration-300">
          View Menu
        </button>
        </div>
        
      </div>

    </header>


    

    </div>
  
  )
}

export default Header
