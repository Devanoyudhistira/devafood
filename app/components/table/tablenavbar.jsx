import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";
import { Alatsi } from "next/font/google";

const alatsi = Alatsi({weight:"400"})

export default function Tablenav() {
    return <nav className="flex items-centers gap-1.5 py-2 px-1 border border-border" >
        <Link href={"/"} >
            <Button variant="ghost" size="icon-sm" > <ArrowLeft/> </Button>
        </Link>
        <div>
            <h4 className="text-light text-orange-700 font-bold text-sm  uppercase" > dine in </h4>
            <h2 className={`text-lg -mt-0.5 font-semibold capitalize ${alatsi.className} ` } > Select your table </h2>
        </div>
    </nav>
}