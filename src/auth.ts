import { jwtDecode } from "jwt-decode";
import {NextAuthOptions} from "next-auth"
import Credentials from "next-auth/providers/credentials"
 export const authOptions:NextAuthOptions ={
  pages:{
    signIn:'/login'
  },
    providers:[
        Credentials({
            name:"credentials",
            credentials:{
                email:{},
                password:{}
            },
             authorize: async(credentials) =>{
              const res=await  fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
                method:"POST",
                body:JSON.stringify({
                    email:credentials?.email,
                    password:credentials?.password
                }),
                headers:{"Content-Type":"application/json"}
              });
              const payload =await res.json()
              console.log( "payload",payload);
      
              
              if (payload.message == "success"){
                const decodedToken:{id:string} = jwtDecode(payload.token);
                
              return{
                user :payload.user,
                token:payload.token,
                id:decodedToken.id,
              }
              }
              else{
                throw new Error (payload.message ||"wrong credential")
              }
             
            },
        }),
    ],

    callbacks: {
      async jwt({ token, user }) {
        if(user){
          token.user =user.user; //obj that return from authorize
          token.token =user.token;//obj=>default user
   
          
        }
         console.log("JWTToken:", token);
        return token; //encrypted ==only server
      },

      async session({ session, token }) {
       session.user = token.user;
      
       
       return session;
      },
    }
 };
 
 
