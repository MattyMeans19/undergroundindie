import NavPanel from "@/components/NavPanel"
import {studios} from "@/lib/test-data/dummy-data"
import Image from "next/image"
import Link from "next/link"

export default function Studios(){
    return(
        <div className="contentPage">
            <div className="h-fit md:h-full p-5 col-span-1">
                <NavPanel /> 
            </div>
            <div className="contentWindow col-span-3 m-5 md:m-0">
                <div className="grow displayWindow overflow-y-scroll inner-scrollbar grid grid-cols-3 gap-10">
                    {studios.map((studio) => (
                        <Link href={`/studios/${studio.name}`} className="contentCard col-span-1" key={studio.id}>
                            <h2 className="text-xl font-bold text-app-text">{studio.name.replace(/-/g, ' ')}</h2>
                            <Image src={studio.image} alt={studio.name} width={400} height={200} className="rounded-md" />
                            <p className="text-app-text font-semibold">Founder: {studio.members[0]?.user}</p>
                            <p className="text-app-text font-semibold">Members: {studio.members.length}</p>
                            <p className="text-app-text">{studio.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}