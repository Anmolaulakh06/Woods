import React from 'react'
import dots from '../assets/green-dot.png'
import d_1 from "../assets/d-1.jpg";
import d_2 from "../assets/d-2.jpg";
import d_3 from "../assets/d-3.jpg";

const Design = () => {
  return (
    <div className='w-full relative h-[1000px] bg-[#eff4f0] '>
        <div className='relative h-[900px]'>
            <img className='w-[250px] absolute top-0 z-0' src={dots} alt="" />
            <img className='w-[500px] absolute rounded-4xl top-[120px] left-[120px] z-5' src={d_1} alt="" />
            <img className='w-[230px] absolute rounded-4xl left-[650px] top-[120px]' src={d_2} alt="" />
            <img className='w-[400px] absolute rounded-4xl top-[370px] left-[480px] z-10' src={d_3} alt="" />
        </div>
        <div className='absolute flex flex-col gap-4 right-[120px] top-[120px] w-[450px]'>
            <h1 className='text-3xl font-medium'>We Help You Make Modern Interior Design</h1>
            <p className='text-[15px] leading-7 text text-gray-600'>Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. Pellentesque habitant morbi tristique senectus et netus et malesuada</p>
            <ul className='text-gray-600 list-[circle] pl-5 grid grid-cols-2 gap-2'>
                <li>Donec vitae odio quis nisl dapibus malesuada</li>
                <li>Donec vitae odio quis nisl dapibus malesuada</li>
                <li>Donec vitae odio quis nisl dapibus malesuada</li>
                <li>Donec vitae odio quis nisl dapibus malesuada</li>
            </ul>
            <button className='bg-black w-[120px] px-2 py-3 text-[19px] font-medium rounded-4xl text-white cursor-pointer'>Explore</button>
        </div>
    </div>
  )
}

export default Design