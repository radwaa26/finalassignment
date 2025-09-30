import React from 'react'
import { ProductType } from '@/types/products.type'
import AddBtn from '../AddBtn/AddBtn'
import Image from 'next/image'

export default function DetailsProduct({data}:{data:ProductType}) {
    const{title,imageCover,description,price,ratingsAverage,category:{name}}=data
  return (
    <div className="container w-full lg:w-[80%] mx-auto p-9 flex  lg:flex-row flex-col">
    <div className=' lg:w-1/4 md:w-1/2 w-3/4 '>
        <div className='p-4'>
<Image src={imageCover} className='w-full' 
width={100}
height={100}
alt={title}/>
        </div>
    </div>
    <div className='w-3/4 '>
    <h1 className='font-bold text-2xl my-4'>{title}</h1>
    <p>{description}</p>
    <p className='text-emerald-600 my-2 '>{name}</p>
     <div className='flex justify-between w-full my-4'>
    <span>{price}EGP</span>
    <span>{ratingsAverage}
    <i className="fa-solid fa-star text-yellow-500"></i>
    </span>
  </div>
  <AddBtn id={data.id}/>
 
   
   </div>
   </div>
  )
}
