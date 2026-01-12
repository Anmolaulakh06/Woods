import React from 'react'
import { FiTruck } from "react-icons/fi";
import { LuShoppingBag } from "react-icons/lu";
import { GiCircleForest } from "react-icons/gi";
import { HiMiniArrowsRightLeft } from "react-icons/hi2";
import dots from "../assets/dots.png"
import furni from "../assets/furniture.jpg"

const Quality = () => {
  return (
    <div className='w-full h-[650px] bg-[#eff4f0] flex items-center justify-between gap-10 pl-[90px] pr-[50px]'>
        <div className='w-[650px] flex flex-col gap-6'>
            <div className='flex flex-col gap-4'>
                <h1 className='text-4xl font-medium'>Why Choose Us</h1>
                <p className='text-[15px] text-gray-600'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.</p>
            </div>
            <div className='grid grid-cols-[320px_320px] gap-8'>
                <div className='flex flex-col gap-2 relative'>
                    <div className='relative z-0'>
                        <div className='w-8 h-8 bg-[#c8cbc9] rounded-full absolute top-1 left-2 -z-10 '></div>
                        <FiTruck className='text-[28px] z-10' />
                        
                    </div>
                    <h1 className='text-xl font-medium'>Fast & Free Shipping</h1>
                    <p className='text-[15px] text-gray-600'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate</p>
                </div>
                <div  className='flex flex-col gap-2 relative'>
                    <div className='relative z-0'>
                        <LuShoppingBag className='text-[28px]'/>
                        <div className='w-8 h-8 bg-[#c8cbc9] rounded-full absolute top-1 left-2 -z-10 '></div>
                    </div>
                    <h1 className='text-xl font-medium'>Easy to Shop</h1>
                    <p className='text-[15px] text-gray-600'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.</p>
                </div>
                <div className='flex flex-col gap-2 relative'>
                    <div className='relative z-0'>
                        <GiCircleForest className='text-[28px]'/>
                        <div className='w-8 h-8 bg-[#c8cbc9] rounded-full absolute top-1 left-2 -z-10 '></div>
                    </div>
                    <h1 className='text-xl font-medium'>24/7 Support</h1>
                    <p className='text-[15px] text-gray-600'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.</p>
                </div>
                <div className='flex flex-col gap-2 relative'>
                    <div className='relative z-0'>
                        <HiMiniArrowsRightLeft className='text-[28px]'/>
                        <div className='w-8 h-8 bg-[#c8cbc9] rounded-full absolute top-1 left-2 -z-10 '></div>
                    </div>
                    <h1 className='text-xl font-medium'>Hassle Free Returns</h1>
                    <p className='text-[15px] text-gray-600'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.</p>
                </div>
            </div>
        </div>
        <div className='relative w-[700px] h-[700px] '>
            <img className=' h-[250px] absolute  top-0' src={dots} alt="" />
            <img className='w-[500px] absolute right-20 top-30 rounded-3xl' src={furni} alt="" />
        </div>
    </div>
  )
}

export default Quality