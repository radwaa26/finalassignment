import * as z from "zod";
 export const checkoutSchema = z.object({
    
    details:z.string().nonempty("details is required"),
    phone:z.string().nonempty("phone is required").regex(/^01[1250][0-9]{8}$/,"not vaild phone number"),
    city:z.string().nonempty("field is required"),
   
   
})

 export type checkoutSchemaType =z.infer<typeof checkoutSchema >