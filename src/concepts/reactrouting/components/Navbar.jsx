import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-16 w-screen bg-gradient-to-r from-blue-300 to-fuchsia-500 flex items-center justify-around'>
       <div className='h-full w-[15%] flex items-center font-bold font-serif'>Logo</div>
       <ul className='h-full w-[40%] flex items-center justify-around'>
        <li className='h-full w-[40%] capitalize cursor-pointer hover:underline items-center justify-around flex font-semibold font-serif'><Link to='/home'>home</Link></li>
        <li className='h-full w-[40%] capitalize cursor-pointer hover:underline items-center justify-around flex font-semibold font-serif'><Link to='/about'>about</Link></li>
        <li className='h-full w-[40%] capitalize cursor-pointer hover:underline items-center justify-around flex font-semibold font-serif'><Link to='/projects'>projects</Link></li>
        <li className='h-full w-[40%] capitalize cursor-pointer hover:underline items-center justify-around flex font-semibold font-serif'><Link to='./contact'>contact</Link></li>
       </ul>
       <div className='h-full w-[15%] flex items-center justify-center'>
        <button className='h-[50%] w-[50%] border-2 rounded-lg capitalize font-medium font-serif'><Link to='/login'>login</Link></button>
       </div>
    </div>
  )
}

export default Navbar