'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from "zod";
import forgetPasswordApi from '@/PasswordAction/ForgetPass.action'
import { useRouter } from 'next/navigation'
export default function ForgetPassword() {
  const SchemaForgetPass=z.object({
    email:z.string().nonempty("email is required"),
  })
  const router = useRouter()
  const form = useForm<z.infer<typeof SchemaForgetPass>>({
    defaultValues: {
      email: '',
     
    },
    resolver: zodResolver(SchemaForgetPass),
  })
  async function handleForgetPass(values: z.infer<typeof SchemaForgetPass>) {
    const res = await forgetPasswordApi(values)
   
    if( res.statusMsg=="success")
    { router.push('/resetCode')}
    else{
        toast.error(res.message,{position:"top-center"})
    }
   
  }

  return (
    <div className="mx-auto w-1/2 py-10">
      <h1 className="font-bold text-3xl text-center my-4">Send Email Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleForgetPass)}>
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
          <Button
            type="submit"
            className="w-full mt-4 cursor-pointer text-white bg-black">
           Send Email
          </Button>
        </form>
      </Form>
    </div>
  )
}
