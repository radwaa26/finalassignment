'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from "zod";
import { useRouter } from 'next/navigation'
import resetPasswordApi from '@/PasswordAction/ResetPassword.action'
export default function ResetPassword() {
  const SchemaResetPass=z.object({
    email:z.string().nonempty("email is required"),
    newPassword:z.string().nonempty("newpassword is required")

  })
  const router = useRouter()
  const form = useForm<z.infer<typeof SchemaResetPass>>({
    defaultValues: {
      email: '',
      newPassword:"",
     
    },
    resolver: zodResolver(SchemaResetPass),
  })
  async function handleResetPass(values: z.infer<typeof SchemaResetPass>) {
    console.log(values);
    
    const res = await resetPasswordApi(values)
    console.log(res);
    if(res.token)
    { router.push('/login')}
    else{
        toast.error(res.message,{position:"top-center"})
    }
   
  }

  return (
    <div className="mx-auto w-1/2 py-10">
      <h1 className="font-bold text-3xl text-center my-4">Reset Password Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleResetPass)}>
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
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className='mt-4'>NewPassword:</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            className="w-full mt-4 cursor-pointer text-white bg-black">
           Reset Password
          </Button>
        </form>
      </Form>
    </div>
  )
}
