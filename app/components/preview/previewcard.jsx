"use client"

import Image from "next/image"
import { Badge } from "../ui/badge"

export default function Previewcard() {
    return <div className="flex w-[93%] gap-2  justify-between border border-border px-2 py-3 shadow-accent-foreground shadow-2xs rounded-lg" >
        <Image alt="hh" src={`https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600`} width={300} height={300} className="size-20 object-cover object-center rounded-lg" />
        <div className="flex w-full h-max items-center justify-between" >
            <div>
                <h1 className="text-lg font-semibold capitalize" >Pizza macarena</h1>
                <div className="flex flex-wrap gap-1 items-center" >
                    <Badge className={`bg-orange-200 text-orange-700 flex items-center justify-center font-medium`} >topping </Badge>
                </div>
            </div>
            <h2 className="text-lg font-bold" > $12.99 </h2>
        </div>

    </div>
}