import React from 'react'
import { getallproducts } from '@/api/products.api';
import Singleproduct from '@/app/_components/Singleproduct/Singleproduct';
import { ProductType } from '@/types/products.type';

export default  async function Allproducts() {
 const data =await getallproducts() //api
  return (<>
 <div className='container w-[80%] mx-auto my-12'> 
 <div className='flex flex-wrap'>

  {data.map((currentproduct:ProductType)=>
  <div key={currentproduct.id} className=' w-full md:w-1/2 lg:w-1/4 xl:w-1/5'>
     <Singleproduct product={currentproduct}/></div>
    ) }
  </div></div>
   
  </>
    
  )
}
