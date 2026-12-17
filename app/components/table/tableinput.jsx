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
const Instrument = Instrument_Sans({ weight: "400" })

export default function Tableinput({ color, textcolor, status, text, nomor, id, kursi, loginact, email, password }) {
    const router = useRouter()
    const [state, logintable, pending] = useActionState(loginact, null)
    if (state?.code === 200) {
        router.push("/")
    }
    console.log(id)
    return (

        <FieldLabel className={`border-2 w-full has-enabled:hover:bg-orange-200 has-disabled:hover:bg-gray-100 has-data-checked:bg-orange-500/40 hover:bg-orange-300`} htmlFor={id}>
            <Field orientation="horizontal">
                <FieldContent>
                    <FieldTitle>Plus</FieldTitle>
                    <FieldDescription>
                        {status} kursi {nomor}
                    </FieldDescription>
                </FieldContent>
                <RadioGroupItem  disabled={status === "berisi"} value={id} id={id} />
            </Field>
        </FieldLabel>
    )
}