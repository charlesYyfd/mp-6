"use client";

import {logIn} from "@/lib/auth";
import Image from "next/image";
import githubLogo from "@/public/github.png";
export const AuthButton=()=>{
    return <button onClick={()=>logIn()} className="bg-indigo-600 flex w-80 item center justify-center gap-2 rounded-lg">
        <Image src={githubLogo} alt="Github Logo" width={31} height={31}/>
        <span>Sign in with Github</span>

    </button>
}