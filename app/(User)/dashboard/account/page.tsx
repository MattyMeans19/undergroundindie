'use client'
import AccountSettings from "@/components/AccountSettings"
import DashboardNav from "@/components/DashboardNav"
import NavBar from "@/components/NavBar"
import PayementWindow from "@/components/PaymentWindow"
import {accountInfo} from "@/lib/test-data/dummy-data"
import { useState } from "react"


export default function Account(){
    const [paymentWindowOpen, setPaymentWindowOpen] = useState(false)
    
    return(
        <div className="relative bg-app-bg flex flex-col gap-5 grow min-w-screen h-full lg:p-3 overflow-y-scroll inner-scrollbar">
            <NavBar />
            <div className="flex flex-col gap-5 md:gap-10 w-full h-fit p-5 ">
                <DashboardNav />
                <AccountSettings />
                <div className="rounded-lg border border-app-border bg-app-card/70 p-4 shadow-sm shadow-black/20 flex flex-col gap-3 md:gap-5">
                    <h1 className="text-lg text-center font-semibold text-app-accent underline">Subscription Status</h1>
                    <p className="text-center text-app-primary text-2xl">You are currently on the <strong className="text-app-accent">{accountInfo.tier}</strong> plan.</p>
                    <button className="w-fit mx-auto rounded-md bg-app-accent px-4 py-2 text-sm font-semibold text-app-bg transition-colors hover:bg-app-accent-hover"
                        onClick={() => {
                            setPaymentWindowOpen(true);
                        }} >
                        Change Subscription
                    </button>
                </div>
            </div>
            {paymentWindowOpen && 
                <div>
                    <PayementWindow />
                    <button className="fixed z-20 md:right-10 right-2 top-2  md:top-10 w-fit mx-auto rounded-md bg-app-accent px-4 py-2 text-sm font-semibold text-app-bg transition-colors hover:bg-app-accent-hover"
                        onClick={() => {
                            setPaymentWindowOpen(false);
                        }} >
                        Close
                    </button>
                </div>
            }
        </div>
    )
}