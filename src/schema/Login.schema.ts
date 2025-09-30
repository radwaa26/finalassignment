import * as z from "zod";
 export const loginScheme = z.object({
    
    email:z.string().nonempty("email is required"),
    password:z.string().nonempty("password is required").min(6,"min length is 6 chars"),
})

 export type loginType =z.infer<typeof loginScheme>