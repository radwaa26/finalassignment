
'use client'
import ClearCartItem from '@/CartActions/ClearCartItem.action'
import { UpdateCartQuantity } from '@/CartActions/UpdateCartQuantity'
import getLoggedUserCart from '@/CartActions/getUserCart.action'
import RemoveItemFromCart from '@/CartActions/removeCart.action'
import { CartContext } from '@/Context/CartContext';
import { Button } from '@/components/ui/button'
import { cartProductType } from '@/types/cart.type'
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner'
export default function Cart() {
  const cartContext = useContext(CartContext);
  const [products, setproducts] = useState([])
  const [isLoading, setisLoading] = useState(true)
  const [updateDesiable, setupdateDesiable] = useState(false)
  const [removeDesiable, setremoveDesiable] = useState(false)
  const [loadingUpdate, setloadingUpdate] = useState(false)
  const [currentID, setcurrentID] = useState("")
  const [totalCartPrice, settotalCartPrice] = useState(0)
  const [cardId, setcardId] = useState("")
  

  async function getUserCart() {
    try {
      const res = await getLoggedUserCart()
      if (res.status == "success") {
        setproducts(res.data.products)
        setisLoading(false)
        settotalCartPrice(res.data.totalCartPrice)
        setcardId(res.cartId)  
        
      }
    } catch  {
      setisLoading(false)
    }
  }
  useEffect(() => { getUserCart() }, []);
  if (!cartContext) {
    return <h1 className='text-center text-red-600 text-xl my-12'>
      Error: CartContext not available
    </h1>;
  }
  async function deleteProduct(id:string) {
    setremoveDesiable(true)
    setupdateDesiable(true)
     const res= await RemoveItemFromCart(id)
     if(res.status=="success"){
      setproducts(res.data.product)
      toast.success("product deleted ✅",{
        position:"top-center",
        duration:3000
      });
      let sum =0
      res.data.products.forEach((product:cartProductType)=>{
        sum += product.count
      })
      getUserCart()
     cartContext?.setnumberOfCartItem(sum)
    setupdateDesiable(false)
     setremoveDesiable(false)
     }
     else{
      toast.error("you can't delete this product",{
        position:"top-center",
        duration:3000
      });
      setremoveDesiable(false)
    setupdateDesiable(false)
     }
     
  }
  async function updateProduct(id:string,count:string,sign:string) {
    setcurrentID(id)
    setloadingUpdate(true)
    setupdateDesiable(true)
    setremoveDesiable(true)
    const res =await UpdateCartQuantity(id,count)
    if(res.status=="success"){
      setproducts(res.data.product)
      toast.success("Quantity updated successfully ✅",{
        position:"top-center",
        duration:3000
      });
    getUserCart()
      setloadingUpdate(false)
      setupdateDesiable(false)
      setremoveDesiable(false)
      if(sign =="+"){
        cartContext?.setnumberOfCartItem(cartContext.numberOfCartItem+1)
      }
      else{
        cartContext?.setnumberOfCartItem(cartContext.numberOfCartItem - 1)
      }
     }
     else{
      toast.error("you can't update the quantity",{
        position:"top-center",
        duration:3000
      });
      setupdateDesiable(false)
      setloadingUpdate(false)
      setremoveDesiable(false)
     }
    
    
  }
  async function removeCartItem() {
    const res = await ClearCartItem()
    console.log(res);
    if(res.message ==="success"){
     

    }
    getUserCart()
    
    
  }
  
  if(isLoading){
    return<h1 className='text-3xl font-bold text-center my-12 text-gray-950 capitalize'>
   IS Loading........................
  </h1>
  }

  return (
    <>
      {products?.length > 0 ? (
        <div className='container w-2/3 mx-auto my-12'>
        <div className='flex justify-end'> 
        <Button  onClick={()=>removeCartItem()}
        className='cursor-pointer bg-emerald-600 hover:bg-emerald-800 mb-4 text-xl text-white'>Clear Cart Item</Button></div>
          <div className="relative overflow-x-auto shadow-lg rounded-lg border border-gray-200">
            <h1 className='text-center text-3xl my-4 font-bold text-emerald-600'>Total cart price : {totalCartPrice}</h1>
            <table className="w-full text-sm text-left text-gray-700">
              <thead className="text-xs text-gray-800 uppercase bg-gray-100 border-b">
                <tr>
                  <th scope="col" className="px-16 py-3">Image</th>
                  <th scope="col" className="px-6 py-3">Product</th>
                  <th scope="col" className="px-6 py-3">Qty</th>
                  <th scope="col" className="px-6 py-3">Price</th>
                  <th scope="col" className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product:cartProductType) =>
                  <tr
                    key={product._id}
                    className="bg-white border-b hover:bg-gray-50"
                  >
                    <td className="p-4">
                      <Image
                        src={product.product.imageCover}
                        className="w-16 md:w-32 max-w-full max-h-full rounded-md shadow-sm border"
                        alt={product.product.title}
                        width={100}
                        height={100}
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {product.product.title}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <button disabled={updateDesiable}
                        onClick={()=>updateProduct(product.product.id,
                          String(product.count -1),"-")}
                          className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium  disabled:bg-slate-900 disabled:text-white
                           h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full hover:bg-gray-100 shadow-sm"
                          type="button"
                        >
                          <svg className="w-3 h-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h16" />
                          </svg>
                        </button>
                      {product.product.id==currentID? loadingUpdate? <i className="fa-solid fa-spinner"></i>  :<span>{product.count}</span> :<span>{product.count}</span> }
                        <button disabled={updateDesiable}
                        onClick={()=>updateProduct(product.product.id, String(product.count +1) ,"+")}
                          className="inline-flex items-center justify-center 
                          h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500
                           bg-white border border-gray-300 rounded-full
                            hover:bg-gray-100 shadow-sm disabled:bg-slate-900 disabled:text-white"
                          type="button"
                        >
                          <svg className="w-3 h-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 1v16M1 9h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {product.price *product.count} EGP
                    </td>
                    <td className="px-6 py-4">
                      <Button onClick={()=>deleteProduct(product.product.id)} 
                      disabled={removeDesiable}
                      className="font-medium text-red-500 cursor-pointer hover:underline disabled:bg-slate-900 rounded-2xl p-5">
                        Remove
                      </Button>
                    </td>
                  </tr>
                )}
                
              </tbody>
              
            </table>
          </div>
        <Link href={`/checkout/${cardId} `}>  <Button className='w-full p-6 my-4 text-white bg-slate-950 text-2xl cursor-pointer hover:bg-slate-700'>Checkout Now</Button></Link>

        </div>
      ) : 
      (
        <h1 className='text-3xl font-bold text-center my-12 text-red-700 capitalize'> no product added yet!! </h1> )}
    </>
  );
}
