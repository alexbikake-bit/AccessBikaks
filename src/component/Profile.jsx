import React from 'react'
import Image from 'next/image'

export default function Profile(props) {
    console.log('This is the props page' , props)
  return (
    <div className='py-4 px-3 bg-stone-500 text-white border border-gray-600'>
        < Image src='/buhari.jpg'alt="Muhammadu Buhari" width={300} height={300} className='w-30 h-30 rounded-full'/>
        <div>
            <p>name:{props.name}</p>
            <p>age:{props.age}</p>
            <p>gender:{props.gender}</p>
            <p>phone:{props.phone}</p>
            </div>
    </div>

  )
}
