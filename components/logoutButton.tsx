"use client";

import {logOut} from "@/lib/auth";

export const LogOutButton=()=>{
    return <button onClick={()=>logOut()} className="bg-indigo-600 flex w-80 item center justify-center gap-2 rounded-lg">Log out from Github</button>
}