
'use server'
 import getMyToken from "@/utilities/getMyToken"
  export  default async function GetloggedUserWishList(){
   try{
    const token =await getMyToken()
    if(!token){
        throw new Error("Not authenticated ")
    }
    const res =await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`,{
        method:"GET",
        headers:{
            "Content-Type":"application/json",
            token:token,

        },
       
    });
    const payload= await res .json()
         return payload

   }
   catch(err){
    return err
   }
   
  }