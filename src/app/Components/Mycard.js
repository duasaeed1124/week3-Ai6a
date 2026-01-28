import React from 'react';
import { MdDevicesOther } from 'react-icons/md'

function Mycard(heading,subheadin,content) {
  return (
        <div className='flex justify-between gap-[20px] mt-[20px]'>
          <div className='bg-white text-black p-[20px]  w-[35%] rounded-[10px]'>
            <span className='font-bold text-[30px] justify-center items-center flex'><MdDevicesOther /></span>
            
            <h2>Web Development</h2>
            <p>Building responsive websites and web applications.</p>
          </div>
        </div>
  )
}

export default Mycard