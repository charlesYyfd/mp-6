"use client";

import {logIn} from "@/lib/auth";

export const authButton=()=>{
    return <button onClick={()=>logIn()}>Sign in with Github</button>
}
/*import Image from "next/image";
import googleLogo from "@/public/google.png";
import {signIn} from "next-auth/react";

export function SignInButton() {
    const handleClick=()=>{
        signIn("google");
    }
    return (
        <button onClick={handleClick}
        >
            <Image src={googleLogo} alt="LOGO" width={40} height={40} />
            <span>GOOGLE AUTH</span>
        </button>
    )
}*/