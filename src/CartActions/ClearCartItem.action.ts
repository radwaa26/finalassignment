 "use server"
 import getMyToken from "@/utilities/getMyToken";
export default async  function ClearCartItem(){
    const token =await getMyToken()
    if(!token){
throw new Error("login please ")
    }
     const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
        method:"DELETE",
        headers:{ token:token},
     });
     const payload =await res.json()
     return payload;
    }