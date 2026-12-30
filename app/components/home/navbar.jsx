"use client"

import { useActionState, useState } from "react"
import Orderadd from "../flashmessage/orderadd"
import Logoutprompt from "./logoutprompt"
import { Bell } from "lucide-react"
import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { LocationEditIcon } from "lucide-react"
import { Utensils } from "lucide-react"
import { Motorbike } from "lucide-react"
import { Receipt } from "lucide-react"
import { ScrollText } from "lucide-react"
import Link from "next/link"
import { Button } from "../ui/button"
import { ArrowLeft } from "lucide-react"
import { usePathname } from "next/navigation"

export default function Navbar({ session, logoutbutton, tablenumber, customerstatus, link = false, name }) {

    const [state, logoutaction, pending] = useActionState(logoutbutton, null)
    const [showprompt, setshowprompt] = useState(false)
    const [dinelocation, setdinelocation] = useState(session)
    const path = usePathname()

    const url = path.split("/")

    return (<nav className="w-full px-3 py-2 h-15 flex items-center justify-between  " >
        <Orderadd error={state?.code !== 200} pending={pending} message={state?.message} show={state?.code === 200} />
        <div className="flex gap-2 items-center" >
            {link && <Button variant="" className={"bg-gray-500 px-2 py-1 rounded-md flex items-center justify-center"} >
                <Link className="size-full flex items-center justify-center" href={"/"} >  <ArrowLeft className="size-4" /> </Link>
            </Button>}
            <div>
                <div>
                    {
                        !customerstatus ?
                            <h1 className="text-sm flex items-center gap-2 font-semibold" >
                                {tablenumber ?
                                    <span className="text-orange-700 font-medium uppercase flex gap-0.5 items-center" ><Utensils className="size-3" />  dine in |
                                        <span className="capitalize font-semibold" >
                                            {name}
                                        </span>
                                    </span>
                                    :
                                    <span className="text-orange-500 font-medium uppercase flex gap-0.5 items-center "> <Motorbike className="size-3" /> take away</span>
                                }
                            </h1>
                            :
                            <h1 className="text-sm flex items-center gap-2 font-semibold" > <LocationEditIcon className="size-4" /> no table and no address</h1>
                    }
                </div>
                {tablenumber && !customerstatus ? <h1 className="text-sm font-semibold text-orange-500" > table {tablenumber} </h1> : <h1 className="text-sm font-semibold text-orange-500" >set your table or address</h1>}
            </div>
        </div>
        {!customerstatus && <Link href={url.includes("preview") ? "/" : "/preview"} >
            <Avatar className="flex flex-col items-center justify-center size-10" >
                {url.includes("preview") ? <Utensils className="text-orange-800" /> : <ScrollText className="text-orange-800" />}
            </Avatar>
        </Link>
        }
        <Logoutprompt loading={pending} logoutbutton={logoutaction} showcondition={showprompt} cancelbutton={() => setshowprompt(false)} />
    </nav>)
}
