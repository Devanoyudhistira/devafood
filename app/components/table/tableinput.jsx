"use client"
import { useActionState } from "react";
import Orderadd from "../flashmessage/orderadd";
import { useRouter } from "next/navigation";
import { Instrument_Sans } from "next/font/google";
import { Label } from "@/components/ui/label"
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
    FieldTitle,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { UtensilsCrossed } from "lucide-react";
const Instrument = Instrument_Sans({ weight: "400" })

export default function Tableinput({ color, textcolor, status, text, nomor, id, kursi, loginact, email, password }) {
    const router = useRouter()
    const [state, logintable, pending] = useActionState(loginact, null)
    if (state?.code === 200) {
        router.push("/")
    }
    console.log(id)
    return (

        <FieldLabel className={`border-2 w-full px-0 py-0 border-orange-700 gap-0 bg-orange-100 has-disabled:bg-accent has-enabled:hover:bg-orange-200 has-disabled:hover:bg-gray-100 h-20 flex-row flex has-data-checked:bg-orange-500/60 hover:bg-orange-300`} htmlFor={id}>
            <Field className={"gap-2"} orientation="horizontal">
            <div className="size-max p-2 bg-orange-600 rounded-lg" > <UtensilsCrossed className="size-4" /> </div>
                <FieldContent>
                    <FieldTitle className={"font-semibold text-sm"} >Table {nomor} </FieldTitle>
                    <FieldDescription className={"text-sm font-medium text-orange-900 capitalize"} >
                        {status === "kosong" ? `${kursi} chair` : "Occupied"  } 
                    </FieldDescription>
                </FieldContent>
                <RadioGroupItem className={""}  disabled={status === "berisi"} value={nomor} id={id} />
            </Field>
        </FieldLabel>
    )
}