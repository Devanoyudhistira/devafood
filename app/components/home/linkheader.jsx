"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import * as motion from "motion/react-client"
import CategoryLink from "./category_link"
export default function Linknavigate() {
    

    return (
        <div className="w-full flex flex-col gap-3 px-4" >
            <h1 className="text-xl font-semibold text-black" >Category</h1>
            <div className="flex items-center gap-2 w-full justify-between " >
                <CategoryLink name={"food"} link={"/"} />
                <CategoryLink name={"drink"} link={"/drink"} />
                <CategoryLink name={"snacks"} link={"/snacks"} />                           
            </div>
        </div>
    )
}