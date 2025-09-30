 'use client'
 import Link from 'next/link'
import React, { useContext } from 'react'
import { signOut, useSession } from "next-auth/react"
import { CartContext } from '@/Context/CartContext'

export default function Navbar() {
    const cartContext = useContext(CartContext);

    if (!cartContext) {
      throw new Error("CartContext must be used within a CartContextProvider");
    }
    
    const { numberOfCartItem } = cartContext;
    
    const { data: session } = useSession()
    

    
    function Logout() {
        signOut({
            callbackUrl:'/login'
        })
    }
    
    
  return (
   <>
   <nav className='bg-emerald-700 text-white'>
    <div className="container  w-full lg:w-[80%] mx-auto p-4 flex flex-col lg:flex-row gap-4 justify-between items-center">
        <div className='left '>
            <ul className='flex gap-2 lg:gap-6 items-center'>
                <li className='text-2xl  '> 
                     <Link href={'/'}><i className="fa-solid fa-cart-shopping"></i>Freshcart</Link>
                     </li>
                {/* <Image src={'/images/freshcart-logo.svg'} alt="logo" width={100} height={100}/> */}

                   
                <li><Link href='/'>Home</Link></li>
                {session&&(<li><Link href='/cart' className='relative'>Cart
                <span className='absolute top-[-15px]  end-[-10px] flex size-5 bg-white text-emerald-600 rounded-full justify-center items-center'>{numberOfCartItem}</span>
                </Link></li>)}

                <li><Link href='/products'>Products</Link></li>
                <li><Link href='/categories'>Categories</Link></li>
                <li><Link href='/brands'>Brands</Link></li>
                {session && (
  <li>
    <Link href="/wishlist" className="relative">
      Wishlist
    </Link>
  </li>
)}
              
              
            </ul>
        </div>
        <div className='right'>
            <ul className='flex gap-4'> 
            {!session? <>
               <li><i className="fa-brands fa-facebook"></i></li>
                <li><i className="fa-brands fa-twitter"></i></li>
                <li><i className="fa-brands fa-instagram"></i></li>
                <li><i className="fa-brands fa-tiktok"></i></li>
                <i><i className="fa-brands fa-linkedin"></i></i>
                <li><Link href={'/register'}>Register</Link></li>
                <li><Link href={'/login'}>Login</Link></li>
               </>:<><li onClick={Logout}><span className='cursor-pointer'>Signout</span></li>
                <li>
                 <h1>Hello {session.user.name}</h1>
                </li></>}
              
                
            </ul>
        </div>

    </div>
   </nav>
   </>
  )
}
