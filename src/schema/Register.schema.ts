import * as z from "zod";
 export const registerScheme = z.object({
    name:z
    .string()
    .nonempty("name is required")
    .min(3,"min length must be 3")
    .max(20,'max length is 20'),
    email:z.string().nonempty("email is required"),
    password:z.string().nonempty("password is required").min(6,"min length is 6 chars"),
    rePassword:z.string().nonempty("repassword is required"),
    phone:z
    .string()
    .nonempty("phone is required")
    .regex(/^01[0251][0-9]{8}$/,"invaild number"),
    
}).refine((object)=>object.password == object.rePassword,
{path:['rePassword'],
error :"password and repassword not match"
})
 export type registerType =z.infer<typeof registerScheme>
