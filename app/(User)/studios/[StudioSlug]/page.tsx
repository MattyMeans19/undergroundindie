import Image from "next/image"
import NavPanel from "@/components/NavPanel"
import {studios} from "@/lib/test-data/dummy-data"

export default async function StudioPage({ params }: { params: { StudioSlug: string } }) {
    const studio = await studios.find((studio) => studio.name === params.StudioSlug)
    if (!studio) {
        return <div>Studio not found</div>
    }

    return (
        <div className="contentPage">
            <div className="h-fit md:h-full p-5 col-span-1">
                <NavPanel />
            </div>
            <div className="contentWindow col-span-3 m-5 md:m-0">
                <div className="grow displayWindow overflow-y-scroll inner-scrollbar grid grid-cols-3 gap-10">
                    <div className="contentCard col-span-3">
                        <h2 className="text-xl font-bold text-app-text">{studio.name}</h2>  
                        <Image src={studio.image} alt={studio.name} width={400} height={200} className="rounded-md" />
                        <p className="text-app-text font-semibold">Founder: {studio.members[0]?.user}</p>
                        <p className="text-app-text font-semibold">Members: {studio.members.length}</p>
                        <p className="text-app-text">{studio.description}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}