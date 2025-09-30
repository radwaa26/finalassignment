"use server";

 export default async function getSubCategory(categoryId: string) {
    const res =await fetch(`https://ecommerce.routemisr.com/api/v1/subcategories/${categoryId}`)
    const {data} =await res.json()
   
    return data;
    
}


  

