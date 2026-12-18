"use client"

import { useActionState, useState } from "react"
import { BoxArrowLeft } from "react-bootstrap-icons"
import * as motion from "motion/react-client"
import Orderadd from "../flashmessage/orderadd"
import Logoutprompt from "./logoutprompt"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Bell } from "lucide-react"
import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { LocationEditIcon } from "lucide-react"

export default function Navbar({ session, logoutbutton ,tablenumber}) {

    const [state, logoutaction, pending] = useActionState(logoutbutton, null)
    const [showprompt, setshowprompt] = useState(false)
    const [dinelocation, setdinelocation] = useState(session)

    console.log(dinelocation)

    return (<nav className="w-full px-3 py-2 h-15 flex items-center justify-between  " >
        <Orderadd error={state?.code !== 200} pending={pending} message={state?.message} show={state?.code === 200} />
        <div>
            <div>
                {
                    tablenumber ?
                        <h1 className="text-sm flex items-center gap-2 font-semibold" > {tablenumber ? <span className="text-orange-700 font-medium uppercase" >dine in</span> : <span className="text-orange-500 font-medium uppercase"> take away</span>} </h1>
                        :
                        <h1 className="text-sm flex items-center gap-2 font-semibold" > <LocationEditIcon className="size-4" /> no table and no address</h1>
                }
            </div>
            {tablenumber  ? <h1 className="text-sm font-semibold text-orange-500" > table {tablenumber} </h1>  : <h1 className="text-sm font-semibold text-orange-500" >set your table or address</h1>}
        </div>
        {session && <Avatar className="flex flex-col items-center justify-center size-10" >
            <Bell className="text-orange-800" />
            <AvatarBadge className="bg-red-500 animate-pulse" >  </AvatarBadge>
        </Avatar>}
        <Logoutprompt loading={pending} logoutbutton={logoutaction} showcondition={showprompt} cancelbutton={() => setshowprompt(false)} />
    </nav>)
}
