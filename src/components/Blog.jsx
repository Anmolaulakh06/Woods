import React from 'react'
import b_1 from "../assets/b-1.jpg";
import b_2 from "../assets/b-2.jpg";
import b_3 from "../assets/b-3.jpg";

const Blog = () => {
  return (
    <div className='w-full h-screen bg-[#eff4f0] flex flex-col items-center '>
        <div className='w-[85%] h-[500px] '>
            <div className='flex justify-between mb-15'>
                <h1 className='text-3xl font-medium'>Recent Blog</h1>
                <p className='font-medium underline'>View All Posts</p>
            </div>
            <div className='flex gap-12'>
                <div>
                    <img className='w-[400px] rounded-4xl' src={b_1} alt="" />
                    <h1 className='text-[20px] pl-[10px] pt-[10px]'>First Time Home Owner Ideas</h1>
                    <p className='pl-[10px] font-medium'><span className='text-gray-600 font-normal'>by</span> Kristin Watson <span className='text-gray-600 font-normal'>on</span> Dec 19, 2021</p>
                </div>
                <div>
                    <img className='w-[400px] rounded-4xl' src={b_2} alt="" />
                    <h1 className='text-[20px] pl-[10px] pt-[10px]'>How To Keep Your Furniture Clean</h1>
                    <p className='pl-[10px] font-medium'><span className='text-gray-600 font-normal'>by</span> Robert Fox  <span className='text-gray-600 font-normal'>on</span> Dec 15, 2021</p>
                </div>
                <div>
                    <img className='w-[400px] rounded-4xl' src={b_3} alt="" />
                    <h1 className='text-[20px] pl-[10px] pt-[10px]'>Small Space Furniture Apartment Ideas</h1>
                    <p className='pl-[10px] font-medium'><span className='text-gray-600 font-normal'>by</span> Kristin Watson <span className='text-gray-600 font-normal'>on</span> Dec 12, 2021</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Blog