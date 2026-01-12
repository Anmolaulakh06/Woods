import React from 'react'
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import people from "../assets/Testimonials"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Testimonials = () => {

      const Prev = ({onClick}) => {
       
        return(
      <div onClick={onClick} className='flex items-center justify-center w-15  h-15 bg-[#cfd2cf] rounded-full absolute top-[50%] -left-[30%] cursor-pointer'>
                <IoIosArrowBack className='text-[30px]'/>
            </div>
        )
      }
         const Next = ({onClick}) => {  
            return(
            <div onClick={onClick} className='flex items-center justify-center w-15  h-15 bg-[#cfd2cf] rounded-full absolute bottom-[34%] -right-[30%] cursor-pointer'>
                <IoIosArrowForward className='text-[30px]'/>
            </div> 
            )
         }

    var settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 8000,
    nextArrow: <Next />,
    prevArrow: <Prev />
  };
  return (
    <div className='bg-[#eff4f0] w-full h-screen flex items-center justify-center'>
        <div className='w-[95%] relative'> 
           
            <div className='w-[800px] mx-auto mb-[180px]'>
                <Slider {...settings}>
                {people.map((item,id) => {
                return(
                    <div key={id} className='flex flex-col items-center justify-center text-center'>
                        <h1 className='text-[35px] font-medium pb-5'>Testiminals</h1>
                        <p className='text-[20px] text-center pb-10 text-gray-600'>{item.content}</p>
                        <img className='w-25 rounded-full mx-auto mb-3' src={item.img} alt="" />
                        <p className='font-medium'>{item.name}</p>
                        <p className='text-gray-600'>{item.intro}</p>
                    </div>
                )
                })}
                </Slider>
            </div>
        </div>

    </div>
  )
}

export default Testimonials