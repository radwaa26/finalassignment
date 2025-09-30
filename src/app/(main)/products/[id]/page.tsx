import React from 'react'
import getProductDetails from '@/api/productsDetails'
import DetailsProduct from '@/app/_components/ProductDetails/DetailsProduct'
import getRelatedProduct from '@/ProductCategoryAction/relatedProductAction'
import { ProductType } from '@/types/products.type'
import Singleproduct from '@/app/_components/Singleproduct/Singleproduct'
export default  async function ProductDetails({params}:{params: Promise<{id:string}>}) {
    const {id} = await params
    const data =await getProductDetails(id)
    if(!data) return<h1>no product data</h1>
    const  RelatedProducts=await getRelatedProduct(data.category._id)
    console.log(RelatedProducts);
    
       

    
  return (
   <>
  <DetailsProduct data={data}/>
  <div className='container w-[80%] mx-auto my-12'> 
 <div className='flex flex-wrap'>

  { RelatedProducts.data.map((currentproduct:ProductType)=><div key={currentproduct.id} className=' w-full md:w-1/2 lg:w-1/4 xl:w-1/5'>
     <Singleproduct product={currentproduct}/></div>
    ) }
  </div></div>
   </>
  )
}
