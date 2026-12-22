import Header from "@/components/Header"
import NavBar from "@/components/NavBar"
import NavPanel from "@/components/NavPanel"

export default function Projects(){
    return(
        <div className="contentPage">
            <div className="h-fit md:h-full p-5 col-span-1">
                <NavPanel /> 
            </div>
            <div className="contentWindow col-span-3 m-5 md:m-0">
                <div className="grow displayWindow overflow-y-scroll inner-scrollbar">
                    <div className="contentCard">
                        <h2 className="text-xl font-bold text-app-text">Projects</h2>
                        <p className="text-app-text">Here you can view community projects and contribute to them.</p>
                    </div> 
                </div>
            </div>
        </div>
    )
}