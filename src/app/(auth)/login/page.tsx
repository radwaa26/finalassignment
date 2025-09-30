'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { loginScheme, loginType } from '@/schema/Login.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { signIn } from "next-auth/react"

import Link from 'next/link'

export default function Login() {
 
  const form = useForm<loginType>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(loginScheme),
  })

  async function handleLogin(values: loginType) {
   const response = await signIn("credentials",{
    email:values.email,
    password:values.password,
    redirect:false,
    callbackUrl:'/'
  });
  console.log((response));
  if(response?.ok){
    toast.success("you logedin successfully",{position:'top-center',duration:4000})
    window.location.href ='/'
  }
  else{
toast.error(response?.error,{position:'top-center',duration:4000})
  }
  
  }

  return (
    <div className="mx-auto w-1/2 py-10">
      <h1 className="font-bold text-3xl text-center my-4">Login Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleLogin)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email:</FormLabel>
                <FormControl>
                  <Input type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel  className='mt-5'>Password:</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Link href={'/forgetPassword'}>
          <h2 className='pt-2 text-xl text-slate-900 hover:text-emerald-700 cursor-pointer'>forget your password?</h2></Link>
         

          <Button
            type="submit"
            className="w-full mt-4 cursor-pointer text-white bg-black"
          >
            Login
          </Button>
        </form>
      </Form>
    </div>
  )
}