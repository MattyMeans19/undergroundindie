import DashboardNav from "@/components/DashboardNav"
import NavBar from "@/components/NavBar"
import { studios } from "@/lib/test-data/dummy-data"
import Image from "next/image"

export default function MyStudios(){
    return(
        <div className="grow max-h-full bg-app-bg relative overflow-y-scroll inner-scrollbar">
            <NavBar />
            <DashboardNav />
            <div className="w-full h-full p-5 md:p-10">
                <h1 className="text-2xl font-bold text-app-accent/40 text-center underline mb-5 md:text-3xl">
                    To Create/Edit a new Studio visit the Studios page from the main Navigation
                </h1>
                <div className="grid grid-cols-1 content-start gap-5 md:grid-cols-2 md:gap-6">
                    {studios.map((studio) => (
                        <article key={studio.id} className="flex h-full flex-col gap-5 rounded-xl border-2 border-app-border bg-app-primary/30 p-5 md:p-6">
                            <h2 className="flex min-h-14 items-center justify-center text-center text-2xl font-bold text-app-accent underline">
                                {studio.name}
                            </h2>
                            <Image
                                src={studio.image}
                                alt={studio.name}
                                width={400}
                                height={400}
                                className="mx-auto w-full max-w-sm rounded-lg object-cover"
                            />
                            <div className="mt-auto space-y-4 border-t border-app-border pt-4">
                                <p className="text-app-secondary">
                                    <span className="block text-sm font-bold uppercase tracking-wide text-app-accent">Role</span>
                                    <span className="text-lg">{studio.role}</span>
                                </p>
                                <p className="text-app-secondary leading-relaxed">
                                    <span className="font-bold text-app-accent">Description: </span>
                                    {studio.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}