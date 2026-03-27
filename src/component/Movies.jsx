'use client'
import Image from 'next/image';
import React, { useEffect, useState } from 'react'

export default function Movies() {
    const [movies, setMovies]=useState([])
    const url = 'https://imdb236.p.rapidapi.com/api/imdb/cast/nm0000190/titles';
    // const url="https://imdb-top-100-movies.p.rapidapi.com/"

const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': process.env.NEXT_PUBLIC_API_KEY,
        'x-rapidapi-host': 'imdb236.p.rapidapi.com',
		// 'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

const getMovies=async ()=>{
    try{
        const res=await fetch(url,options)
        //your response will come in json format so you need to parse it to js object
        const data=await res.json()
        console.log(data)
        setMovies(data)
    }
    catch(error){
        console.log(error.message)
    }
    
}

useEffect(()=>{
    getMovies()
}, [])



  return (
    <div className='h-screen w-screen  grid grid-cols-4 gap-4 p-4 overflow-y-scroll'>
        {movies.length>0 ? movies.map(movie=>(
            <div className='w-50 group' key={movie.id}>
                {/* <Image src={movie.primaryImage} width
                ={300} height={300} alt='movie poster' className='w-50 h-50'/> */}

                <iframe src={movie.trailer} frameBorder="0"></iframe>
                <div className=' bg-gray-700 w-50 h-70 rounded-lg p-4 flex flex-col gap-3'>
                    <h2>{movie.primaryTitle}</h2>
                    
                </div>
                </div>
        )) : <p className='text-white text-2xl'>Loading</p>}
    </div>
  )
};

