

import getAllBrands from '@/api/brands.api'
import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { BrandType } from '@/types/brands.type';
export default  async function BrandsPage() {
  
   
   const res = await getAllBrands()
 
  
  return (
    <>
     <div className="container w-[80%] mx-auto my-12">
      <h1 className='text-4xl text-center text-emerald-700 font-bold'>All Brands</h1>
      <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-3  gap-6 py-9 px-5">
        {res.map((product:BrandType) => (
          <Link 
            key={product._id} 
            href={`/products/${product._id}`} 
          >
            <div className="border rounded-lg shadow-md p-4 bg-white hover:shadow-lg transition cursor-pointer">
              <Image
                src={product.image}
                alt={product.name}
                width={100}
                height={100}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-bold text-center text-emerald-700">{product.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>

    
    </>
 
  )
}
