"use client"

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {signIn , signOut} from "next-auth/react";
export const Appbar = () =>{

  const session = useSession();  

  return <div>
      <button onClick = {() => { 
            signIn()
      }}>SIGN In</button>


    <button onClick = {() => { 
            signOut()
      }}>SIGN Out</button>

    {JSON.stringify(session)}

  </div>
}