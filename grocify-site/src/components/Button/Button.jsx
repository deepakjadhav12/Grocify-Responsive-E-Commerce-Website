import React from 'react'

const Button = (props) => {
  return (
    // <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-7 py-3 rounded-full hover:from-orange-500 hover:to-orange-600 transition md:text-lg text-md font-semibold scale-100 hover:scale-105 cursor-pointer'>
    <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-7 py-3 md:px-7 md:py-3 rounded-full font-semibold text-md md:text-md hover:from-orange-500 hover:to-orange-600 hover:scale-105 transition-transform transition-colors duration-300 ease-in-out cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-300'>
  

        {props.content}
    </button>
  )
}

export default Button
