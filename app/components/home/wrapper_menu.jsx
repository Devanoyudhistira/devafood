"use client"

import { Search } from "lucide-react"
import Link from "next/link"
import { Button } from "../ui/button"
import { Utensils } from "lucide-react"
import { MapPin } from "lucide-react"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import Menucontainer from "./menucontainer"
import Searchgroup from "./search_group"
import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Spinner } from "../ui/spinner"

const jakarta = Plus_Jakarta_Sans({ weight: "400" })
const inter = Inter({ weight: "400" })

export default function WrapperMenu({ tabledata, food, searchquery, customertable, topping }) {
    console.log(customertable)    
    const [foodname, setfoodname] = useState("")
    const router = useRouter()
    const [pending, starttransition] = useTransition()
    function searchfood(e) {
        e.preventDefault()
        starttransition(() => {
            router.push(`?searchquery=${encodeURIComponent(foodname)}`);
        });
    }
    return <>
        <div className="w-full flex flex-col gap-2 px-2 py-1 " >
            <Searchgroup issearching={searchquery} searchfunc={searchfood} namechange={setfoodname} />
            {customertable &&
                <div className="w-[93%] self-center min-h-32 py-1 max-h-max bg-orange-200 px-2 flex flex-col gap-1 rounded-lg" >
                    <div className={`${inter.className} px-4`} >
                        <h1 className="text-[15px] Font-semibold " >Where should we bring your order</h1>
                        <p className="text-sm font-medium text-gray-100" > Enter your address or your table number to pick so we can deliver your food </p>
                    </div>
                    <div className={`w-full mt-2 self-end text-xs flex justify-evenly items-center ${jakarta.className} `} >
                        <Link href={"/table"} >
                            <Button variant="secondary" className={"bg-orange-500 hover:bg-orange-400 font-semibold"} >
                                <Utensils /> Enter Table
                            </Button>
                        </Link>
                        <Button variant="secondary" className={`font-semibold`} >
                            <MapPin /> Enter address
                        </Button>
                    </div>
                </div>
            }
        </div>

        {pending ? <div className="h-full flex flex-col items-center justify-center" >            
            <Spinner className={`size-20`} />
            <h1 className="text-2xl" > searching your food </h1>
        </div> : <Menucontainer customertable={customertable} data={topping} searchtrue={searchquery} table={tabledata} food={food} />}
    </>
}