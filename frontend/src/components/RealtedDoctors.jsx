import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom';

const RealtedDoctors = ({docid, speciality}) => {
    const {doctors} = useContext(AppContext);
    const [relD, setRelD]  = useState([]);
    const navigate = useNavigate();

    useEffect(()=>{
        if(doctors.length > 0 && speciality){
            const doctorsData = doctors.filter((doc)=>doc.speciality==speciality && doc._id !=docid);
            setRelD(doctorsData);
        }

    },[doctors,speciality,docid])

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10 '>
        <h1 className='text-3xl font-medium'>Top Doctors To Book</h1>
        <p className='sm:w-1/3 text-center text-sm'>Simply browse through out extensive list of doctors</p>
        <div className='w-full grid grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
            {
                relD.slice(0,5).map((item, index)=>(
                 <div key={index} onClick={()=>{navigate(`/appointement/${item._id}`); scrollTo(0,0)}} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-2 transition-all  duration-500'>
                    <img src={item.image} className='bg-blue-50' />
                    <div className='p-4'>
                        <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                            <p className='w-2 h-2 bg-green-500 rounded-full'></p><p>Available</p>
                        </div>
                        <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                        <p className='text-gray-600 text-sm'>{item.speciality}</p>
                    </div>
                 </div>
                ))
            }
        </div>
        <button onClick={()=>{navigate('/doctors').scrollto(0,0)}}   className='bg-blue-100 text-gray-600 px-12 py-3 rounded-full mt-10 cursor-pointer'>More</button>
    </div>
  )
}

export default RealtedDoctors