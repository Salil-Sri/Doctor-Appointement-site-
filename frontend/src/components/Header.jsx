import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row flex-wrap bg-[#5f6FFF] rounded-lg px-6 md:px-10 lg:px-10'>
        {/* left side */}
        <div className='md:w-1/2 flex flex-col justify-center gap-4 py-10 m-auto md:py-[10vw] items-center'>
            <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight '>Book Appointement <br/> with trusted Doctors</p>
            <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm'>
                <img src={assets.group_profiles} alt=""  className='w-28' />
                <p>Simply browse through out extensive list of doctors<br className='hidden md:block lg:block'/>
                   and book an appointement that suits your schedule.
                </p>
            </div>
            <a href="#speciality" className='flex items-center ml-14 gap-2 bg-white px-8 py-3 rounded-full text-gray-600 test-sm m-auto hover:scale-105 transition-all duration-300'>
               Book Now  <img src={assets.arrow_icon} className='w-3'/>
            </a>
        </div>
        {/* right side */}
        <div className='md:w-1/2  relative'>
            <img src={assets.header_img}  className='w-full md:absolute bottom-0 h-auto rounded-lg' />
        </div>
    </div>
  )
}

export default Header