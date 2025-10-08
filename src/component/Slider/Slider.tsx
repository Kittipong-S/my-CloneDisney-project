import React, { useEffect, useRef, useState } from 'react'
import { HiChevronRight,HiChevronLeft } from "react-icons/hi2";
import GobalApi from '../../sevice/GlobalApi'
const IMAGE_BASE_URL ='https://image.tmdb.org/t/p/original'
const screemWindow = window.innerWidth
function Slider() {
    const [movieList, setMovieList] = useState([]);
    const elementRef= useRef(1);
    useEffect(() => {
        gerMovieVideo();
    }, [])

    const gerMovieVideo = () => [
        GobalApi.getMovieVideodb.then(resp => {
            // console.log(resp.data.results)
            setMovieList(resp.data.results)

        })
    ]
const sliderRight=(element)=>{
    element.scrollLeft+=screemWindow-110
}
const sliderLeft=(element)=>{
    element.scrollLeft-=screemWindow-110
}

    return (
        <div>
            <HiChevronLeft className='hidden md:block text-white 
            text-[30px] absolute mx-8 mt-[300px] cursor-pointer' onClick={()=>sliderLeft(elementRef.current)}/>
            <HiChevronRight className='hidden md:block text-white 
            text-[30px] absolute mx-8 mt-[300px] cursor-pointer right-0' onClick={()=>sliderRight(elementRef.current)}/>
        
        
        <div  className='flex overflow-x-auto w-full  px-16 py-4
        scrollbar-hide scroll-smooth' ref={elementRef} >
            {movieList.map((item)=>(

            <img src={IMAGE_BASE_URL+item.backdrop_path} 
            className='min-w-full  h-[600px] object-cover 
            object-left-top mr-5 rounded-md hover:border-[4px]
             border-gray-400 transition-all duration-100 ease-in' 
            />
            
            ))}
            </div>
        </div>
    )
}

export default Slider
