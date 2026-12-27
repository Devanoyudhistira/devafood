import convertToMoney from "@/app/function/convert";
import truncate from "@/app/function/truncat";
import { PlusIcon } from "lucide-react";
import Image from "next/image";


export default function Toppick({ image, name, harga,adminpage=false }) {
    return <div className="flex flex-col w-45  h-63 shrink-0 gap-1 px-1 py-2 shadow-[4px_2px_4px] shadow-stone-950/10 rounded-xl " >
        <Image src={image ? `https://bmqqribeuxnppfcxittg.supabase.co/storage/v1/object/public/devafood/${image}` : "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"} className="rounded-xl" alt="" width={400} height={400} />
        <h1 className="text-lg font-semibold " > {name} </h1>
        <div className="h-full  flex justify-between pl-1 items-end" >
            <h1 className="font-bold text-xl text-orange-600 " > {convertToMoney(harga)} </h1>
            {!adminpage && <button type="submit" className="text-2xl w-max self-end p-1 justify-self-end shadow-[1px_1px_10px] shadow-orange-600 bg-orange-400 text-white rounded-xl" >
                <PlusIcon className="size-6" />
            </button>}
        </div>
    </div>
}