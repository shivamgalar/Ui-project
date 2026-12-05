import React from 'react'
import HeroText from './HeroText'
import Arrow from './Arrow'

const LeftContent = () => {
  return (
    <div className='h-full w-1/3 bg-white p-6 flex flex-col   '>
     
        <HeroText/>
        <div className='mt-auto'>
        <Arrow/>
        </div>
       
  
    </div>
  )
}

export default LeftContent
 