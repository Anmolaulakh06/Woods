import React from 'react'
import Navbar from './Navbar'
import sofa from "../assets/sofa.png"
import dots from "../assets/dots.png"

const Hero = () => {
  return (
    <div style={{backgroundColor: "#3B5D50"}} className='h-screen'>
        <Navbar />
        <div className='flex flex-col lg:flex-row justify-between h-[600px] [@media(max-width:1400px)]:mx-10  mx-30 items-center '>
            <div className='w-[460px] [@media(max-width:1250px)]:mx-10 '>
                <h1 className='text-6xl [@media(max-width:1250px)]:text-5xl mb-10 text-white font-bold'>Modern Interior Design Studio</h1>
                <p className='text-gray-400 mb-10'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.</p>
                <div className='flex gap-4 font-medium'>
                    <button style={{backgroundColor:"#F2C94C"}} className=' py-3 px-10 rounded-4xl text-xl'>Shop Now</button>
                    <button className='border-gray-400 border-2 text-white text-xl py-3 px-10 rounded-4xl hover:border-white transition duration-300'>Explore</button>
                </div>
            </div>
            <div>
                <img className='relative w-[700px] z-2 mt-[50px]' src={sofa} alt="" />
                <img className='absolute top-[150px] right-[50px] h-[250px] opacity-20' src={dots} alt="" />
            </div>
        </div>
    </div>
  ) 
}

export default Hero