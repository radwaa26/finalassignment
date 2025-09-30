 'use client'
 import React from 'react'
import img1 from '../../../../public/images/slider-image-1.jpeg'
import img2 from '../../../../public/images/slider-image-2.jpeg'
import img3 from '../../../../public/images/slider-image-3.jpeg'
import img5 from '../../../../public/images/grocery-banner-2.jpeg'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules'


export default function MainSlider() {
  return (
    <>
     <div className='w-[80%] mx-auto p-4 my-5 flex'>
<div className='w-3/4'>
<Swiper
      spaceBetween={0}
      slidesPerView={1}
     modules={[Autoplay]}
     autoplay={{delay:2000}}
     
    >
      <SwiperSlide>
         <Image src={img1} alt='img1' className='w-full object-cover h-[400px]'></Image>
      </SwiperSlide>
      <SwiperSlide> 
        <Image src={img3} alt='img1' className='w-full object-cover h-[400px]'></Image>
        </SwiperSlide>
      <SwiperSlide> 
        <Image src={img5} alt='img1' className='w-full object-cover h-[400px]'></Image>
        </SwiperSlide>
      
      
    </Swiper>
</div>
<div className='w-1/4'>
<Image src={img2} alt='img1' className='w-full object-cover h-[200px]'></Image>
<Image src={img3} alt='img1' className='w-full object-cover h-[200px]'></Image>
</div>
    </div></>
   
  )
}
