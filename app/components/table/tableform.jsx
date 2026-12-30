"use client"

import { Input } from "@/components/ui/input"
import {
    Field,
    FieldLabel,
} from "@/components/ui/field"
import { Alatsi, Instrument_Sans } from "next/font/google";
import { Login } from "@/app/actions/tableauth";
import Tableinput from "./tableinput";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useActionState, useState } from "react";
import { Button } from "../ui/button";
import { CircleCheck } from "lucide-react";
import { Spinner } from "../ui/spinner";

const instrument = Instrument_Sans({ weight: "500" })
const alatsi = Alatsi({ weight: "400" })

export default function Tableform({ data }) {
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [state, logintable, pending] = useActionState(Login, null)
    return <form action={logintable}>
        <Field className={`gap-0.5 ${instrument.className}`} >
            <FieldLabel className={"text-sm font-semibold"} > Customer name </FieldLabel>
            <Input name="customer_name" required className="text-lg py-1 px-1 rounded-md" placeholder="enter your name here" />
        </Field>
        <h1 className={`${alatsi.className} text-xl mt-2 font-semibold capitalize`} > Choose a table </h1>
        <div className="flex justify-center items-center self-center w-[95%] bg-white rounded-2xl gap-3 " >
            <RadioGroup name="email" value={selectedSeat}
                onValueChange={setSelectedSeat} className=" w-screen flex items-center justify-center"  >
                <div className="grid grid-cols-2 w-full gap-2" >
                    {data.map(e =>
                        <Tableinput email={e.email_meja} key={e.id} id={e.id} password={"password"} nomor={e.nomer_meja} kursi={e.jumlah_kursi} text={e.status.trimEnd()} status={e.status.trimEnd()} color={e.status.trimEnd() === "kosong" ? "bg-orange-100 border-orange-700 border-2" : "bg-gray-100"} textcolor={e.status.trimEnd() === "kosong" ? "text-orange-600" : "text-gray-500"} />
                    )}
                </div>
            </RadioGroup>
        </div>
        <div className="flex justify-center items-center w-full mt-5" >
            <Button disabled={!selectedSeat && pending} variant="default" size="lg" type={"submit"} className={`bg-orange-600 disabled:bg-orange-200 w-full text-white font-bold text-lg flex items-center gap-1`} > {!selectedSeat ? <span>Please choose the table</span> : ""}
                {!pending && selectedSeat && <CircleCheck className="size-4" />} {pending ? <span className="flex items-center gap-2" > <Spinner /> Loading </span> : selectedSeat && "Confirm table " + selectedSeat} </Button>
        </div>
    </form>
}