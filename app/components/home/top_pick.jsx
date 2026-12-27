"use client"
import convertToMoney from "@/app/function/convert";
import truncate from "@/app/function/truncat";
import { PlusIcon } from "lucide-react";
import Image from "next/image";
import Modal_order from "./modal_order";
import { useState } from "react";
import { Badge } from "../ui/badge";


<<<<<<< HEAD
export default function Toppick({ image, name, harga,adminpage=false }) {
    return <div className="flex flex-col w-45  h-63 shrink-0 gap-1 px-1 py-2 shadow-[4px_2px_4px] shadow-stone-950/10 rounded-xl " >
=======
export default function Toppick({ image, name, harga, topping, id }) {
    const [foodOrder, setfoodOrder] = useState(false)
    const toppinglist = topping.filter(e => e.makanan === id)
    return <div className="flex flex-col w-45 h-68  shadow-yellow-500 shadow-[2px_2px_4px] shrink-0 gap-1 px-1 py-2   rounded-xl " >
>>>>>>> 93ac610 (redesign:top pick card now have the same functionality with the regular food card)
        <Image src={image ? `https://bmqqribeuxnppfcxittg.supabase.co/storage/v1/object/public/devafood/${image}` : "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"} className="rounded-xl" alt="" width={400} height={400} />
        <div>
            <h1 className="text-sm font-bold " > {name} </h1>
            <div className="flex flex-wrap gap-1 items-center" >
                {toppinglist.map(e => <Badge className={`bg-orange-200 text-orange-700 flex items-center justify-center font-medium text-xs`} key={e.id} >{e.nama} </Badge>)}
            </div>
        </div>
        <div className="h-full  flex justify-between pl-1 items-end" >
            <h1 className="font-bold text-xl text-orange-600 " > {convertToMoney(harga)} </h1>
<<<<<<< HEAD
            {!adminpage && <button type="submit" className="text-2xl w-max self-end p-1 justify-self-end shadow-[1px_1px_10px] shadow-orange-600 bg-orange-400 text-white rounded-xl" >
                <PlusIcon className="size-6" />
            </button>}
=======
            <button onClick={() => setfoodOrder(!foodOrder)} className="bg-orange-400  shadow-[1px_1px_10px] shadow-orange-600 rounded-xl p-1 text-white" type="submit"> <PlusIcon /> </button>
>>>>>>> 93ac610 (redesign:top pick card now have the same functionality with the regular food card)
        </div>
        <Modal_order topping={toppinglist} setOpen={setfoodOrder} open={foodOrder} />
    </div>
}