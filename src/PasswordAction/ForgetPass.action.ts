"use server"
export default async function forgetPasswordApi(values: { email: string }) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(values),
    });
    const text = await res.text()  
    let data
    try {
      data = JSON.parse(text)     
    } catch {
      data = { error: true, status: res.status, raw: text }
    }   
    return data
  
 
}