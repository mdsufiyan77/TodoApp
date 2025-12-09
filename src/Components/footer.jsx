import React from 'react'
import logo from '../assets/logo.png'


const footer = () => {
  return (
    <div className='bg-[#07152b] text-xl text-white flex justify-center items-center  text-center w-full h-16 fixed bottom-0 right-0 gap-2 ' >
      <h5>Created with 🧡 by sufiyan</h5>
      <a href="https://github.com/mdsufiyan77" target='_blank' rel="noreferrer">
      <img 
      src={logo} 
      alt="github"
      width={25}
      className='rounded-2xl hover:scale-[1.1] duration-150' />
      </a>
    </div>
  )
}

export default footer
