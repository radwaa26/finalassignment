'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useParams } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import {checkoutSchemaType,checkoutSchema} from "@/schema/checkout.schema"
import { onlinePayment } from '@/CheckOutAction/onlineCheckout.action'
export default function Checkout() {
  const {id}:{id:string}=useParams()
  const form = useForm<checkoutSchemaType>({
    defaultValues: {
        "details": "",
        "phone": "",
        "city": ""
    },
     resolver: zodResolver(checkoutSchema),
  })

  async function handleCheckout(values:checkoutSchemaType ) {
    
    const res =  await onlinePayment(id,"",values);
    console.log(res);
     if(res.status ==="success") {console.log(res.session.url);
    window.location.href=res.session.url}
    
    
  }

  return (
    <div className="mx-auto w-1/2 py-10">
      <h1 className="font-bold text-3xl text-center my-4">Checkout Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleCheckout)}>
          <FormField
            control={form.control}
            name="details"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Details:</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel  className='mt-5'>Phone:</FormLabel>
                <FormControl>
                  <Input type="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel  className='mt-5'>City:</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full mt-4 cursor-pointer text-white bg-black"
          >
            Pay Now
          </Button>
        </form>
      </Form>
    </div>
  )
}