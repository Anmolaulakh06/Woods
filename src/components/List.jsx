import React from 'react'
import item_1 from "../assets/item-1.png"
import item_2 from "../assets/item-2.png"
import item_3 from "../assets/item-3.png"

const List = () => {
  return (
    <div className='bg-[#eff4f0] w-full h-[400px] flex justify-around'>
        <div className='flex items-center'>
            <div className='relative w-[200px]'>
                <div className='bg-[#d3d9d4] w-[150px] h-[150px] rounded-4xl'></div>
                <img className='w-[160px] absolute -top-4 -left-2' src={item_1} alt="" />
            </div>
            <div className='w-[230px]'>
                <h1 className='font-medium'>Nordic Chair</h1>
                <p className='text-[15px]'>Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio</p>
                <p>Read More</p>
            </div>
        </div>
        <div className='flex items-center'>
            <div className='relative w-[200px]'>
                <div className='bg-[#d3d9d4] w-[150px] h-[150px] rounded-4xl'></div>
                <img className='w-[190px] absolute -top-4 -left-2' src={item_2} alt="" />
            </div>
            <div className='w-[230px]'>
                <h1 className='font-medium'>Kruzo Aero Chair</h1>
                <p className='text-[15px]'>Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio</p>
                <p>Read More</p>
            </div>
        </div>
        <div className='flex items-center'>
            <div className='relative w-[200px]'>
                <div className='bg-[#d3d9d4] w-[150px] h-[150px] rounded-4xl'></div>
                <img className='w-[190px] absolute -top-6 -left-4' src={item_3} alt="" />
            </div>
            <div className='w-[230px]'>
                <h1 className='font-medium'>Ergonomic Chair</h1>
                <p className='text-[15px]'>Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio</p>
                <p>Read More</p>
            </div>
        </div>
    </div>
  )
}

export default List