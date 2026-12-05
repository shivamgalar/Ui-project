import React from 'react'

const RightCardContent = (props) => {
  return (
    <div>
      
            <div className=" absolute top-0 left-0 h-full w-full p-5 flex flex-col justify-between">
                <h2 className="bg-white rounded-full   h-12 w-12 flex justify-center items-center font-semibold text-xl">{props.id+1}</h2>
                <div>
                    <p className='text-shadow-2xl text-xl leading-relaxed text-white mb-14 '>{props.intro}</p>
                    <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}} className='bg-blue-600 text-white font-semibold px-7 py-3 rounded-full text-md'>{props.tag}</button>
                    <button className='bg-blue-600 text-white font-semibold px-5 py-3 rounded-full text-md'><i class="ri-arrow-right-line"></i></button>
                </div>
                </div>
                


            </div>
        </div> 
  )
}

export default RightCardContent
