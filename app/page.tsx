"use server";
import googleLogo from "@/public/google.png"
import githubLogo from "@/public/github.png"
import Image from "next/image";
import {auth} from "@/auth";
import {AuthButton} from "@/components/authButton";
import {LogOutButton} from "@/components/logoutButton";
export default async function MainPage(){
    const session=await auth();
    if(session?.user){
        return(
            <div className="flex items-center justify-center h-screen bg-gray-800">
            <div className="flex flex-col gap-6 items-center justify-center w-[90%] max-w-md p-6 bg-indigo-400 rounded-lg">
                <h1>You are signed in!</h1>
                {session.user.image! &&(<Image src={session.user.image} alt={session.user.name??"Avatar"} width={60} height={60} />)}
                <p>Your current username is: {session.user.name}</p>
                <p>Your current email is:{session.user.email}</p>
                <div>
                    <LogOutButton/>
                </div>
            </div>
            </div>
        )
    }
    return (
        <div className="flex items-center justify-center h-screen bg-gray-800">
            <div className="flex flex-col gap-6 items-center justify-center w-[90%] max-w-md p-6 bg-indigo-400 rounded-lg">
                <h3>Please Sign In</h3>
                <AuthButton />
            </div>
        </div>
    )

}