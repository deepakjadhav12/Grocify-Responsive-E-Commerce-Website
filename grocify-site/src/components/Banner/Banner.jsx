import React from 'react'

const Banner = ({ title, bgImage }) => {
  return (
    <div className='h-[50vh] mt-25 flex justify-center items-center bg-cover bg-center relative'
      style={{ backgroundImage: `url(${bgImage})`}}>
      <h2 className='text-5xl text-zinc-800 bg-white p-5 rounded-xl font-bold z-10'>{title}</h2>
      <div className='bg-black absolute inset-0 opacity-50'></div>
    </div>
  )
}

export default Banner
