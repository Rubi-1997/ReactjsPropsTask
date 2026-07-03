import React from 'react'

const Card = ({photos}) => {
  console.log(photos)
  return (
    <>
 {
  photos.map((ele)=>{
    console.log(ele.img)
     return(
      <div className="max-w-sm rounded overflow-hidden shadow-lg box_border  py-10 ">
      <div className="flex justify-center items-center flex-col">

    <div className='flex flex-col justify-center items-center text-white'>
       <img  src={ele.img} className="w-25 h-28" alt="nature images"/>
      <h1 className='font-bold'>Card {ele.id}</h1>
    <p className='text-sm'>This is card {ele.id} description</p>
    </div>
    
  </div>
  </div>
     )
  })
 }
  
  </>

  )
}

export default Card