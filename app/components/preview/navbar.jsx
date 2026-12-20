"use client"

import { ArrowLeft } from "lucide-react"
import { Utensils } from "lucide-react"
import { Plus_Jakarta_Sans } from "next/font/google"
import Link from "next/link"
import { Badge } from "../ui/badge"

const jakarta = Plus_Jakarta_Sans({ weight: "500" })

export default function Navbar({tablenumber, }) {
    return <nav className={jakarta.className + "  border border-border w-screen rounded-md px-2 py-1 flex items-center justify-between "} >
        <div className="text-sm font-bold  py-1 flex items-center gap-2" >
            <Link className="bg-gray-200 rounded-xl flex items-center justify-center p-2" href={"/"} > <ArrowLeft /> </Link>
            <div>
                <h2>  Devano Yudhistira </h2>
                <h3 className="text-xs" > Table {tablenumber} </h3>
            </div>
        </div>
        <div className="flex items-center gap-2" >
            <div>
                {/* <h1 className="text-sm font-bold uppercase" > Order list </h1> */}
                <Badge className={"bg-amber-100 text-orange-600 capitalize font-medium"} > 5 Items </Badge>
            </div>
        </div>
    </nav>
}