'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form'
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
  } from "@/components/ui/input-otp"
  import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp"
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from "zod";
import { useRouter } from 'next/navigation'
import resetCodeApi from '@/PasswordAction/ResetCode.action'
export default function ResetCode() {
    const router = useRouter()
  const SchemaResetCode=z.object({
    resetCode:z.string().nonempty("resetcode is required"),
  })
 
  const form = useForm<z.infer<typeof SchemaResetCode>>({
    defaultValues: {
        resetCode:"",
     
    },
    resolver: zodResolver(SchemaResetCode),
  })
  async function handleResetCode(values: z.infer<typeof SchemaResetCode>) {
    const res = await resetCodeApi(values)
    console.log("API Response:", res)
   
    if( res.status=="Success")
    { router.push('/resetPassword')}
    else{
      toast.error(res.message,{position:"top-center"})
       
   }
   
   }

  return (
    <div className="mx-auto w-1/2 py-10">
      <h1 className="font-bold text-3xl text-center my-4">Verfiy Your Code</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleResetCode)}>
          <FormField
            control={form.control}
            name="resetCode"
            render={({ field }) => (
              <div className="flex justify-center pt-4" >
              <FormItem>
                <FormLabel className='text-xl text-center flex justify-center text-emerald-800'>ResetCode:</FormLabel>
              
                <FormControl>
                
                <InputOTP{...field} maxLength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS} >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  
                </FormControl>
                
              </FormItem>
              </div>
            )}
          />
          <Button
            type="submit"
            className="w-full mt-4 cursor-pointer text-white bg-slate-700 hover:bg-slate-900  text-xl">
            Verfiy Code
          </Button>
        </form>
      </Form>
    </div>
  )
}


