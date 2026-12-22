'use client'
import Feed from "@/components/Feed"
import NavPanel from "@/components/NavPanel"

export default function Dashboard(){


    return(
        <div className="contentPage">
            <div className="h-fit md:h-full p-5 col-span-1">
               <NavPanel /> 
            </div>
            <div className="w-full h-full px-5 col-span-3 overflow-y-scroll inner-scrollbar">
                <Feed />
            </div> 
        </div>
    )
}