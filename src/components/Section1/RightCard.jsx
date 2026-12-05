import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    return (
        <div className='h-full  shrink-0 w-1/4 bg-amber-200 rounded-4xl relative'>
            <img className='h-full w-full object-cover  overflow-hidden rounded-4xl' src={props.img}  alt=""></img>
            <RightCardContent color={props.color} intro={props.intro} id={props.id} tag={props.tag}/>
        </div> 
    )
}

export default RightCard
