 'use client'
 import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules'
import Image from 'next/image';
import { categoryType } from '@/types/category.type';

export default function CategorySwipper({data}:{data:categoryType[]}) {
  
   
  return (
    <> 
    <div className=' container w-[80%] mx-auto'>  
    <h1 className='text-slate-500 font-semibold my-2'> shop popular categories</h1>
    <Swiper
    spaceBetween={0}
    slidesPerView={7}
   modules={[Autoplay]}
   autoplay={{delay:2000}}>

    {data.map((category:categoryType)=> <SwiperSlide key={category._id}>
       <Image src={category.image}
        alt='img1'
       width={500}
       height={500}
        className='w-full  object-fill h-[150px]'>
        </Image>
        <p className='font-bold text-center '>{category.name}</p>
    </SwiperSlide>)}
   
   
    
  </Swiper></div>
  </>
  
    
  )
}
