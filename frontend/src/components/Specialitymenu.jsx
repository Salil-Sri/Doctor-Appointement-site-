import React from 'react'
import { Link } from 'react-router-dom'
import { specialityData } from '../assets/assets'
const Specialitymenu = () => {
  return (
    <div id ="#speciality" className='flex flex-col items-center gap-4 py-16 text-gray-800' >
        <h1 className='text-3xl font-medium'>Find By Speciality</h1>
        <p className='sm:w-1/3 text-center text-sm'>Simply browse through out extensive list of doctors and book an appointement that suits your schedule.</p>
        <div className='flex sm:justify-center gap-4 pt-5 w-full overflow-scroll'>
          {specialityData.map((item, index)=>(
            <Link to={`/doctors/${item.speciality}`} onClick={()=>scrollTo(0,0)} key={index}  className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 transition-transform duration-500 hover:-translate-y-2'>
             <img src={item.image} className='w-16 sm:w-24 mb-2 '/>
             <p>{item.speciality}</p>
            </Link>
          ))}
        </div>
    </div>
  )
}

export default Specialitymenu