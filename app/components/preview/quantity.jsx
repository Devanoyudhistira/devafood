"use client"

import { Plus } from "lucide-react"
import { Button } from "../ui/button"
import { Minus } from "lucide-react"

export default function Quantitybutton({ addquantity, reducequantity, number }) {

    return (
        <div className="w-max flex items-center gap-2 justify-evenly" >
            <Button onClick={addquantity} variant="outline" size="icon-sm" >
                <Plus />
            </Button>
            {number}
            <Button onClick={reducequantity} variant="secondary" size="icon-sm" >
                <Minus />
            </Button>
        </div>
    )
}