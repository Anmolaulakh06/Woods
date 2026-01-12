import React from 'react'
import logo from "../assets/logo.png"
import { FaUser } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";

const Navbar = () => {
  return (
    <div className=' w-full h-24 flex justify-between items-center '>
        <img className='w-40 h-40 ml-20 ' src={logo} alt="" />
        <ul className='flex mt-3 text-white gap-6 text-[22px]'>
            <li className='border-b-4  border-[#F2C94C] pb-1'>Home</li>
            <li className=' hover:border-b-4 border-[#F2C94C] pb-1 transition-all duration-100'>Shop</li>
            <li className=' hover:border-b-4 border-[#F2C94C] pb-1 transition-all duration-100'>About us</li>
            <li className=' hover:border-b-4 border-[#F2C94C] pb-1 transition-all duration-100'>Services</li>
            <li className=' hover:border-b-4 border-[#F2C94C] pb-1 transition-all duration-100'>Blog</li>
            <li className=' hover:border-b-4 border-[#F2C94C] pb-1 transition-all duration-100'>Contact us</li>
        </ul>
        <div className='text-white flex gap-8 mr-20 mt-3 text-2xl'>
            <FaUser />
            <MdOutlineShoppingCart className='text-[26px]' />
        </div>
    </div>
  )
}

export default Navbar