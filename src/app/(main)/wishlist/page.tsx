"use client"
import GetloggedUserWishList from '@/WishlistAction/getLoggedUserWishlist'
import RemoveFromwishlistApi from '@/WishlistAction/removeFromWishlist'
import AddBtn from '@/app/_components/AddBtn/AddBtn'
import { Button } from '@/components/ui/button'
import { WishlistProduct } from '@/types/wishlist.type'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'
import Image from "next/image";

export default function WishList() {
  const [products, setproducts] = useState<WishlistProduct[]>([])
 

  async function getUserWishlist() {
    try {
    
       const res = await GetloggedUserWishList()
        
      if (res.status == "success") {
       
        setproducts(res.data)
        toast.success(res.message,{
          position:"top-center"
        })
      }else{toast.error(res.message)}
     
      
    } catch (err) {
      return err
     
    }
  }   

  async function removeFav(id: string) {
    const res = await RemoveFromwishlistApi(id)
    if (res.status == "success") {
      setproducts(res.data)
      toast.success(res.message, { position: "top-center", duration: 2000 })
    }
  }  

  useEffect(() => {
    getUserWishlist()
  }, [])

  return (
    <>
      {products.length > 0 ? (
        <div className="container mx-auto my-12">
          <h1 className="text-3xl font-bold text-center mb-8 text-emerald-700">
            My Wishlist
          </h1>

          <div className="space-y-6">
            {products.map((item) => (
              <div key={item._id}
                className="flex items-center justify-between border rounded-lg shadow p-4"
              >
                <div className="flex items-start gap-4">
                  <Image
                    src={item.imageCover}
                    alt={item.title}
                    className="w-24 h-24 object-cover "
                    width={100}
                    height={100} />
                  <div>
                    <h2 className="text-lg font-semibold">{item.title}</h2>
                    <p className="text-gray-600">{item.price} EGP</p>
                    <Button
                      onClick={() => removeFav(item.id)}
                      className="text-red-600 text-sm hover:underline mt-2"
                    >
                      Remove
                    </Button>
                  </div>
                </div>

                <div className="p-10">
                  <AddBtn id={item.id} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <h1 className="text-3xl p-20 text-center text-slate-700 font-bold">
          No items in WishList
        </h1>
      )}
    </>
  )
}

  

