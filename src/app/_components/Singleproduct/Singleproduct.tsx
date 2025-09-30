import React from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  
  import Image from 'next/image';
import Link from 'next/link';
import { ProductType } from '@/types/products.type';
import AddBtn from '../AddBtn/AddBtn';

import AddFavIcon from '../AddFavIcon/AddFavicon';


export default function Singleproduct({product}:{product:ProductType}) {
  
  return (
    <div className="p-4 relative"> 
    <Card className="gap-2 p-2 relative">
      
      <Link href={`/products/${product.id}`}> 
        <CardHeader>
          <CardTitle className="relative">
            <Image 
              src={product.imageCover} 
              width={500} 
              height={500} 
              alt={product.title}
            />
          </CardTitle>
          <CardDescription className="text-green-700">
            {product.category.name}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-bold line-clamp-1">{product.title}</p>
        </CardContent>
        <CardFooter>
          <div className="flex justify-between w-full">
            <span>{product.price}EGP</span>
            <span>
              {product.ratingsAverage}
              <i className="fa-solid fa-star text-yellow-400"></i>
            </span>
          </div>
        </CardFooter>
      </Link>
     <AddFavIcon id={product.id}/>
      <AddBtn id={product.id}/>
    </Card>
  </div>
  
  )
}
