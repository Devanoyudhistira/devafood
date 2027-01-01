import { Hourglass } from "lucide-react";
import { Button } from "../ui/button";

export default function WaitingBlock({ status }) {
    return <div className=" py-1 h-max gap-5 justify-between shadow-2xs shadow-black/20 rounded-lg flex flex-col w-full bg-orange-200 "  >
        <div className="flex justify-between  px-5 items-center " >
            <div className="items-center flex gap-2 " >
                <div className="bg-orange-400 size-max p-2 rounded-xl" >
                    <Hourglass className="size-6" />
                </div>
                <h1 className="text-sm font-bold" > 5 Items for table 12 </h1>
            </div>
            <Button size="lg" variant="secondary" > View Order </Button>
        </div>
        <div className="w-full text-sm font-semibold px-3 flex justify-evenly items-center gap-0.5" >
            <div className="w-full" >
                <div className={`w-full h-1.5 ${status === "pending" || "process" || "finished" ? "bg-orange-400" : "bg-white"} rounded-lg`} ></div >
                <h3> Pending </h3>
            </div>
            <div className="w-full" >
                <div className={`w-full h-1.5 ${status !== "pending"  ? "bg-orange-500" : "bg-white"} rounded-lg`} ></div >
                <h3> Process </h3>
            </div>
            <div className="w-full" >
                <div className={`w-full h-1.5 ${status === "finished" ? "bg-orange-600" : "bg-white"} rounded-lg`} ></div >
                <h3> Finished </h3>
            </div>
        </div>
    </div>
}