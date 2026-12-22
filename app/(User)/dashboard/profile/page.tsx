'use client'
import NavPanel from "@/components/NavPanel"
import UserProfile from "@/components/UserProfile"

export default function Profile(){
    return(
        <div className="contentPage flex min-h-0 flex-col md:grid">
            <div className="h-fit md:h-full p-5 col-span-1">
                <NavPanel /> 
            </div>
            <div className="min-h-0 min-w-0 w-full flex-1 p-5 col-span-3 overflow-y-auto inner-scrollbar md:h-full">
                <UserProfile />
            </div>
        </div>
    )
}