"use client"

import Image from "next/image"
import { Badge } from "../ui/badge"
import convertToMoney from "@/app/function/convert"

export default function Previewcard({ foodname, image, foodprice, toppinglist, id }) {
    console.log(toppinglist)
    console.log(id)
    const toppingprice = toppinglist.filter(e => id === e.order_id ).reduce((acc, current) => { return acc + current.topping_id.harga }, 0)
    return <div className="flex w-[93%] gap-2  justify-between border border-border px-2 py-3 shadow-accent-foreground shadow-2xs rounded-lg" >
        <Image alt="hh" src={image ? `https://bmqqribeuxnppfcxittg.supabase.co/storage/v1/object/public/devafood/${image}` : "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"} width={300} height={300} className="size-20 object-cover object-center rounded-lg" />
        <div className="flex w-full h-max items-center justify-between" >
            <div>
                <h1 className="text-lg font-semibold capitalize" > {foodname} </h1>
                <div className="flex flex-wrap gap-1 items-center" >
                    {toppinglist.map(e =>
                        id === e.order_id && <Badge key={e.id} className={`bg-orange-200 text-orange-700 flex items-center justify-center font-medium`} >{e.topping_id.nama} </Badge>
                    )}
                </div>
            </div>
            <h2 className="text-lg font-bold" > {convertToMoney(foodprice + toppingprice)} </h2>
        </div>

    </div>
}