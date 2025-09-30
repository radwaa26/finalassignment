'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel,FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { registerScheme,registerType } from '@/schema/Register.schema'
import{zodResolver} from '@hookform/resolvers/zod'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import React from 'react'
import {useForm} from 'react-hook-form'
import { toast } from 'sonner'
export default function Register() {
   const router =useRouter()
  const form = useForm<registerType>({
    defaultValues:{
    "name": "",
    "email":"",
    "password":"",
    "rePassword":"",
    "phone":""
    },
    resolver:zodResolver(registerScheme)
  })
  async function   handleRegister(values:registerType) {
    console.log(values);
    try {
      const res  = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,values);


      if ( res.data.message === "success") {
        toast.success("Register Suseccufully",{position:'top-center',duration:3000})
        router.push('/login')
        
        
      } 
       
      
    }  catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message ?? "Something went wrong", {
        position: "top-center",
        duration: 3000,
      })
  }
    
}
  
  return (
    <>
    <div className='mx-auto w-1/2 py-10'>
      <h1 className='font-bold text-2xl text-center my-4'>Register Now</h1>
    <Form {...form}>
  <form onSubmit={form.handleSubmit(handleRegister)}>
  <FormField
    control={form.control}
    name="name"
    render={({ field }) => (
      <FormItem>
        <FormLabel>Name:</FormLabel>
        <FormControl>
        <Input type="text" {...field} />
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
   <FormField
    control={form.control}
    name="email"
    render={({ field }) => (
      <FormItem>
        <FormLabel>Email:</FormLabel>
        <FormControl>
        <Input type="email" {...field} />
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
   <FormField
    control={form.control}
    name="password"
    render={({ field }) => (
      <FormItem>
        <FormLabel>Password:</FormLabel>
        <FormControl>
        <Input type="Password" {...field} />
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
   <FormField
    control={form.control}
    name="rePassword"
    render={({ field }) => (
      <FormItem>
        <FormLabel>confirm password:</FormLabel>
        <FormControl>
        <Input type="password" {...field} />
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
   <FormField
    control={form.control}
    name="phone"
    render={({ field }) => (
      <FormItem>
        <FormLabel>Phone:</FormLabel>
        <FormControl>
        <Input type="tel" {...field} />
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <Button className=' w-full mt-4 cursor-pointer text-white bg-black'>Register</Button>
  </form>
</Form>
      </div>
      
      </>
    
  )

    }