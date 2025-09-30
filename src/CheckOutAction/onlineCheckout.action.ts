"use server"

import { checkoutSchemaType } from "@/schema/checkout.schema"
import getMyToken from "@/utilities/getMyToken"

 export async function onlinePayment( 
    cardId:string,
    url=process.env.NEXTAUTH_URL,
    formValues:checkoutSchemaType) {
    const token = await getMyToken()
    if(!token)throw new Error("login first")
   const res =await fetch
   (`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cardId}?${url}`,{
    method:"POST",
    headers:{
        token:token,
        "Content-Type":"application/json",
        

    },
    body: JSON.stringify({shippingAddress:formValues}),
   })
   const payload = await res.json();
  
   
   return payload;
    }
    
