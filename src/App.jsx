import { useState } from 'react'
import Card from './Card'


function App() {

  const array=[{
    "id":1,
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zYxJpcMfIoweHAzMy_GuhdjFJnTjv_-UITRx57rH-g&s=10"
  },
  {
    "id":2,
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDg2rUItPcFp5GIFP1JtGEh-TqR94XRxJenGwZDVbPeA&s=10"
  },
{
    "id":3,
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMoLcYa_jYhFXcMBfGIcAfYJ-1H0S1520ImWXSUuyXUg&s=10"
  },
{
    "id":4,
    "img":"https://m.media-amazon.com/images/I/71RWw4rR6LL._AC_UF894,1000_QL80_.jpg"
  },
  {
    "id":5,
    "img":"https://static.vecteezy.com/system/resources/thumbnails/049/855/347/small/nature-background-high-resolution-wallpaper-for-a-serene-and-stunning-view-photo.jpg"
  },
  {
    "id":6,
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR31PdNyCMMzYJ36nxUAluKqaR8bdKWLQv5se6FTuM85A&s=10"
  },
  {
    "id":7,
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbrYzQI_JG8KLS4Fj0FfDGAvi9biQbsTLZxW9PZyF6UQ&s=10"
  },
  {
    "id":8,
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoazMOOQotg9_-kdTzzs1guG4WUIu8BqbT0R8QaMRBbg&s=10"
  },
  {
    "id":9,
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLBtW8W60lnIb5N1CsY8d430KofTZXDMBFZgSlrs-1Uw&s=10"
  },
]
  

  return (
    <>
    <div className=' justify-between items-center bg-black h-full px-4' >
      <div className='p-4 flex justify-center items-center'><h1 className='text-blue-400 text-2xl font-bold'>All the Cards are here</h1></div>
      <div className='flex justify-center items-center'>
        <div className='grid grid-cols-3 gap-25 w-3/5 py-12'>
        <Card photos={array}/>
         
      </div>
      </div>
    </div>
    </>
  )
}

export default App
