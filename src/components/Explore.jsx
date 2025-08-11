import React from 'react'
import { menu_list } from '../assets/frontend_assets/assets'

const Explore = ({category,setCategory}) => {
  return (
    <section className="max-w-7xl mx-auto my-12 px-6">
      
      {/* Heading + Paragraph */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          Explore Our <span className="text-red-500">Menu</span>
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Discover a variety of mouth-watering dishes made with fresh ingredients 
          and bold flavors. From appetizers to desserts, our menu has something 
          to satisfy every craving. Start exploring and find your next favorite meal!
        </p>
      </div>

      {/* Horizontal Menu List */}
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
        {menu_list.map((item, index) => (
          <div 
            key={index} 
            onClick={()=>setCategory(prev===item.menu_name?'All':item.menu_name)}
            className="flex-shrink-0 w-32 text-center cursor-pointer group"
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-transparent group-hover:border-red-500 transition-all duration-300">
              <img 
                src={item.menu_image} 
                alt={item.menu_name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="mt-3 text-gray-700 font-medium group-hover:text-red-500 transition-colors">
              {item.menu_name}
            </p>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Explore
