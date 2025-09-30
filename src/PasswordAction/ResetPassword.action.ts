"use server"
export default async function resetPasswordApi(values: {email: string, newPassword: string }) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(values),
    });
   const data =await res.json()
   console.log(data);
   return data
   
  
 
}