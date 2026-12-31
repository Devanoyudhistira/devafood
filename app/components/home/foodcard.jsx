"use client"

import convertToMoney from "@/app/function/convert"
import truncate from "@/app/function/truncat"
import supabase from "@/app/supabase/supabase"
import Image from "next/image"
import Link from "next/link"
import * as motion from "motion/react-client"
import Orderadd from "../flashmessage/orderadd"
import { useActionState, useState } from "react"
import { Plus } from "lucide-react"
import { PlusIcon } from "lucide-react"
import { Plus_Jakarta_Sans } from "next/font/google"
import Modal_order from "./modal_order"
import { Badge } from "@/components/ui/badge"

const jakarta = Plus_Jakarta_Sans()

export default function Foodcard({ nama, harga, image, desc, id, addorder, topping, table, customertable }) {

    const [state, orderact, pending] = useActionState(addorder, null)
    const [foodOrder, setfoodOrder] = useState(false)
    // console.log(table)


    const toppinglist = topping.filter(e => e.makanan === id)

    return (<div className={`w-full h-34 font-${jakarta.className} bg-white px-2 py-1 flex gap-2 items-center rounded-2xl overflow-hidden shadow-xs shadow-gray-700/30 relative`} >
        <Orderadd error={state?.code !== 200} pending={pending} message={state?.message} show={state?.code === 200} />
        <Image width={600} height={600} src={image ? `https://bmqqribeuxnppfcxittg.supabase.co/storage/v1/object/public/devafood/${image}` : "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"} className="w-30 h-[90%] bg-black flex-none object-center rounded-2xl object-cover" alt={nama} />
        <div className="flex items-start gap-2" >
        </div>
        <div className="flex flex-col  h-full w-full justify-between" >
            <div>
                <h1 className="text-lg  font-semibold text-orange-600  " > {nama} </h1>
                <div className="flex flex-wrap gap-1 items-center" >
                    {toppinglist.map(e => <Badge className={`bg-orange-200 text-orange-700 flex items-center justify-center font-medium`} key={e.id} >{e.nama} </Badge>)}
                </div>
            </div>
            <div className="w-full  py-1 flex items-center justify-between">
                <h1 className="text-xl font-bold text-orange-600" > {convertToMoney(harga)} </h1>
                {!customertable && <button onClick={() => setfoodOrder(!foodOrder)} className="bg-orange-400  shadow-[1px_1px_10px] shadow-orange-600 rounded-xl p-1 text-white" type="submit"> <PlusIcon /> </button>}
            </div>
        </div>
        <Modal_order topping={toppinglist} id={id} table={table} setOpen={setfoodOrder} open={foodOrder} />
    </div>)
} ''