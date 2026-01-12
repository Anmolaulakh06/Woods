import React from 'react'
import couch from "../assets/couch.png"
import { BsSendFill } from "react-icons/bs";
import { CiMail } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";

const Contact = () => {
  return (
    <div className='w-full h-screen flex flex-col items-center relative '>
        <div className='flex items-center justify-between w-[1320px]'>
            <div className='flex flex-col gap-4 pt-[70px]'>
                <h1 className='flex items-center gap-4 text-[29px] text-[#3B5D50] font-medium'><CiMail className='text-[40px] text-gray-600'/>Subscribe to Newsletter</h1>
                <div className='flex gap-4 items-center'>
                    <input className='border-1 border-gray-600 rounded-[5px] pl-3 w-[250px] py-3' type="text" placeholder='Enter your name'/>
                    <input className='border-1 border-gray-600 rounded-[5px] pl-3 w-[250px] py-3' type="email" placeholder='Enter your email'/>
                    <div className='bg-[#3B5D50] px-6 py-4 rounded-[5px]'><BsSendFill className='text-white text-[20px]'/></div>
                </div>
            </div>
            <img className='w-[400px] absolute right-20  ' src={couch} alt="" />
        </div>
        <div className='flex items-center justify-around gap-10 w-full h-[800px] px-[100px]'>
            <div className='flex flex-col gap-6 w-[450px]'>
                <h1 className='text-3xl text-[#3B5D50] font-medium'>Woods.</h1>
                <p className='text-gray-600'>Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. Pellentesque habitant</p>
                <ul className='flex gap-3 '>
                    <li className='w-[45px] h-[45px] bg-gray-200 rounded-full flex items-center justify-center hover:bg-[#3B5D50] group'><CiFacebook className='text-[#3B5D50] text-[30px] group-hover:text-white'/></li>
                    <li className='w-[45px] h-[45px] bg-gray-200 rounded-full flex items-center justify-center hover:bg-[#3B5D50] group'><FaTwitter className=' text-[#3B5D50] text-[25px] group-hover:text-white'/></li>
                    <li className='w-[45px] h-[45px] bg-gray-200 rounded-full flex items-center justify-center hover:bg-[#3B5D50] group'><FaInstagram className='text-[#3B5D50] text-[27px] group-hover:text-white'/></li>
                    <li className='w-[45px] h-[45px] bg-gray-200 rounded-full flex items-center justify-center hover:bg-[#3B5D50] group'><CiLinkedin className='text-[#3B5D50] text-[30px] group-hover:text-white'/></li>
                </ul>
            </div>
            <div className='flex gap-35 list-none mt-[40px]'>
                <div className='flex flex-col gap-4 w-[100px] text-[15px]'>
                    <li>About us</li>
                    <li>Services</li>
                    <li>Blog</li>
                    <li>Contact us</li>
                </div>
                <div className='flex flex-col gap-4 w-[100px] text-[15px]'>
                    <li>Support</li>
                    <li>Knowledge base</li>
                    <li>Live chat</li>
                </div>
                <div className='flex flex-col gap-4 w-[100px] text-[15px]'>
                    <li>Jobs</li>
                    <li>Our team</li>
                    <li>Leadership</li>
                    <li>Privacy Policy</li>
                </div>
                <div className='flex flex-col gap-4 w-[120px] text-[15px]'>
                    <li>Nordic chair</li>
                    <li>Kruzo Aero</li>
                    <li>Ergonomic Chair</li>
                </div>
            </div>
        </div>
        <hr className='w-[1320px] border-gray-200 absolute top-[650px]'/>
        <div className='flex items-center justify-between w-[1320px] text-gray-600 absolute top-[670px]'>
            <h1>Copyright ©2025. All Rights Reserved. — Designed with love by <span className='text-black'>Designing marks</span></h1>
            <div className='flex gap-4'>
                <h1>Terms & Conditions</h1>
                <h1>Privacy Policy</h1>
            </div>
        </div>
    </div>
  )
}

export default Contact