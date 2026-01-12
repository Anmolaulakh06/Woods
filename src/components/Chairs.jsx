import React from 'react';
import item_1 from "../assets/item-1.png";
import item_2 from "../assets/item-2.png";
import item_3 from "../assets/item-3.png";
import { FaCirclePlus } from "react-icons/fa6";
 
const Chairs = () => {
  return (
    <div className='w-full h-[650px] bg-[#eff4f0] flex items-center justify-around'>
        <div className='w-[330px] ml-[60px] '>
            <h1 className='text-4xl mb-3'>Crafted with excellent material.</h1>
            <p className='text-[15px] mb-3 text-gray-600'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate veit imperdiet dolor tempor tristique.</p>
            <button className='bg-black text-white px-8 py-3 rounded-full text-[18px]'>Explore</button>
        </div>
        <div className='flex gap-10'>
            <div className='flex gap-3 flex-col bg items-center group transition-all duration-300 hover:scale-110 '>
                <img className='w-[280px] mb-[21px]  ' src={item_1} alt="" />
                <h2 className='text-xl font-medium'>Nordic Chair</h2>
                <p className='text-[20px] font-bold'>$50.00</p>
                <FaCirclePlus size={30} className='text-3xl scale-50 opacity-0 group-hover:opacity-100       group-hover:scale-100 transition-all duration-300'/>
            </div> 
            <div className='flex gap-3 flex-col items-center group transition-all duration-300 hover:scale-110'>    
                <img className='w-[320px] ml-4' src={item_2} alt="" />
                <h2 className='text-xl font-medium'>Kruzo Aero Chair</h2>
                <p className='text-[20px] font-bold'>$78.00</p>
                <FaCirclePlus size={30} className='text-3xl scale-50 opacity-0 group-hover:opacity-100 group-hover:scale-100  transition-all duration-300'/>
            </div>
            <div className='flex gap-3 flex-col items-center group transition-all duration-300 hover:scale-110'>
                <img className='w-[320px] mb-[21px]' src={item_3} alt="" />
                <h2 className='text-xl font-medium'>Ergonomic Chair</h2>
                <p className='text-[20px] font-bold'>$43.00</p>
                <FaCirclePlus size={30} className='text-3xl scale-50 opacity-0  group-hover:opacity-100 group-hover:scale-100 transition-all duration-300'/>
            </div>
        </div>
    </div>
  )
}

export default Chairs