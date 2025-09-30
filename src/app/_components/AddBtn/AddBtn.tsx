 'use client'

import AddToCart from '@/CartActions/AddToCart';
import { CartContext } from '@/Context/CartContext';
 import { Button } from '@/components/ui/button'
import React, { useContext } from 'react'
import { toast } from 'sonner';

export default function AddBtn({id} : {id:string}) {
  const cartContext = useContext(CartContext);

  if (!cartContext) {
    throw new Error("CartContext must be used within a CartContextProvider");
  }
  const { numberOfCartItem, setnumberOfCartItem } = cartContext;
     async function CheckAddProduct(id:string){
  const res =await AddToCart(id)
 
  if(res.status ==="success"){
    toast.success("Product Added Successfully ✔",{
      position:"top-center",
      duration:3000,
    });
  setnumberOfCartItem(numberOfCartItem + 1)
  }
  else{
    toast.error( res.message,{
      position:"top-center",
      duration:3000,
    });
  }
  
 
        
    }

  return (
    <Button onClick={()=>CheckAddProduct(id)} className='bg-emerald-700 cursor-pointer text-white w-full' variant="outline">Add to cart</Button>
  )
  }



  

