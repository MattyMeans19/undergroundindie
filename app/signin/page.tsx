'use client'
import Header from "@/components/Header";
import { AccountInfo } from "@/lib/definitions"
import Link from "next/link";
import { useEffect, useState } from "react";
import { redirect } from "next/navigation";

export default function SignIn(){
    const [login, setLogin] = useState({
        username: "",
        password: ""
    })

    return(
        <div className="grow max-h-screen  overflow-y-scroll inner-scrollbar xlg:overflow-clip bg-app-bg flex flex-col p-5">
            <div className="items-center border-3 rounded-xl border-app-border md:m-15 lg:m-30 content-center bg-app-card relative h-full">
                <Link href="/" className="text-lg text-app-secondary md:left-15 md:top-5 absolute">← Back</Link>
                <p className="text-5xl text-app-accent text-center p-10">Welcome back to the <strong className="text-app-accent font-sketch">Revolution</strong>!</p>
                <div className="flex flex-col md:grid grid-cols-3 gap-10 p-2 md:p-15 lg:p-40 items-center h-full">
                    <label htmlFor="user-name" className="text-2xl text-app-secondary text-end">User Name: </label>
                    <input type="text" name="user-name" autoComplete="yes" className="formInput md:col-span-2 lg:col-span-1 max-w-fit md:max-w-sm" onChange={(e) => setLogin({...login, username: e.target.value})}></input>
                    <label htmlFor="password" className="text-2xl text-app-secondary text-end row-start-2">Password: </label>
                    <input type="password" name="password" autoComplete="yes" className="formInput col-start-2 row-start-2 md:col-span-2 lg:col-span-1 max-w-fit md:max-w-sm" onChange={(e) => setLogin({...login, password: e.target.value})}></input>
                    <button className="rounded-2xl bg-app-accent hover:bg-app-primary w-60 place-self-center py-2 text-2xl row-start-3 col-start-2">
                        Sign In
                    </button>
                </div>                
            </div>

        </div>
    )
}