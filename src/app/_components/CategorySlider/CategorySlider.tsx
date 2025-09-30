import getAllCategories from '@/api/AllCategories'
import React from 'react'
import CategorySwipper from '../CategorySwipper/CategorySwipper';
export default async function CategorySlider() {
    const data =await getAllCategories()
    
  return (
   <>
   <CategorySwipper data={data}/>
   </>
    
    
  )
}
