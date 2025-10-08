import React from 'react'
import disney from '../assets/image/disney.png'
import marvel from '../assets/image/marvel.png'
import nationalG from '../assets/image/nationalG.png'
import pixar from '../assets/image/pixar.png'
import starwar from '../assets/image/starwar.png'

import starwarV from '../assets/video/star-wars.mp4'
import disneyV from '../assets/video/disney.mp4'
import marvelV from '../assets/video/marvel.mp4'
import nationalGV from '../assets/video/national-geographic.mp4'
import pixarV from '../assets/video/pixar.mp4'


function ProductionHouse() {
    const  productionHouseList =[
        {
        id:1,
        image:disney,
        video:disneyV
    },
    {
        id:2,
        image:pixar,
        video:pixarV
    },
    {
        id:3,
        image:marvel,
        video:marvelV
    },
    {
        id:4,
        image:nationalG,
        video:nationalGV
    },
    {
        id:5,
        image:starwar,
        video:starwarV
    }
]
  return (
    <div className='flex gap-2 md:gap-10 p-2 px-5 md:px-16 '>
      {productionHouseList.map((item)=>(
        <div className=' border-[2px] border-gray-600 rounded-lg hover:scale-110 
        transition-all ease-in-out duration-300 shadow-xl shadow-gray-600'>
            
            <img src={item.image} className='w-full z-[1]'/>
            <video src={item.video} autoPlay loop playsInline 
            className='absolute top-0 rounded-md z-0 opacity-0 hover:opacity-50 '/>
            
        </div>
      ))}
    </div>
  )
}

export default ProductionHouse
