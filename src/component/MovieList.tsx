import React, { useEffect, useState, useRef } from 'react'
import GlobalApi from '../sevice/GlobalApi'
import MovieCard from './MovieCard'
import { HiChevronRight, HiChevronLeft } from "react-icons/hi2";
import  HrmovieCard from './HrmovieCard';

function MovieList({ genreId,index_ }) {
    const [movieList, setMovieList] = useState([])
    // const screemWindow = window.innerWidth
    const elementRef = useRef(null);
    useEffect(() => {
        getmovieBygenreId()
    })
    const getmovieBygenreId = () => {
        GlobalApi.getmovieByGenreId(genreId).then(resp => {
            // console.log(resp.data.results)
            setMovieList(resp.data.results)

        })
    }

    const sliderRight = (element) => {
        element.scrollLeft+= 500;
    }
    const sliderLeft = (element) => {
        element.scrollLeft-= 500;
    }
    return (

        <div className='relative'>
            <HiChevronLeft className={`hidden md:block text-white 
            text-[50px] absolute p-2 z-10 ${index_%3==0? 'mt-[75px]':'mt-[150px]'} cursor-pointer`} onClick={() => sliderLeft(elementRef.current)} />


            <div  className='flex overflow-x-auto gap-8 scrollbar-hide 
             pt-5 px-3 pb-5 scroll-smooth' ref={elementRef}>
                {movieList.map((item, index) => (
                    <>
                   {index_%3==0? <HrmovieCard movie={item} /> : <MovieCard movie={item} />}
                   </>

                ))}
            </div> 
            <HiChevronRight className={`hidden md:block text-white 
            text-[50px] absolute p-2 z-10 top-0 ${index_%3==0? 'mt-[75px]':'mt-[150px]'} cursor-pointer right-0`} onClick={() => sliderRight(elementRef.current)} />
        </div>
    )
}

export default MovieList
