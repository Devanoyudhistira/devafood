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
import { useState } from "react";

const instrument = Instrument_Sans({ weight: "500" })
const alatsi = Alatsi({ weight: "400" })

export default function Tableform({ data }) {
    const [selectedSeat, setSelectedSeat] = useState("");
    return <form action="">
        <Field className={`gap-0.5 ${instrument.className}`} >
            <FieldLabel className={""} > Customer name </FieldLabel>
            <Input className="text-lg py-1 px-1 rounded-md" placeholder="enter your name here" />
        </Field>
        <h1 className={`${alatsi.className} text-xl mt-2 font-semibold capitalize`} > Choose a table </h1>
        <div className="flex justify-center items-center self-center w-[95%] bg-white rounded-2xl gap-3 " >
            <RadioGroup value={selectedSeat}
                onValueChange={setSelectedSeat} className=" w-screen flex items-center justify-center"  >
                <div className="grid grid-cols-2 w-full gap-2" >
                    {data.map(e =>
                        <Tableinput email={e.email_meja} key={e.id} id={e.id} password={"password"} loginact={Login} nomor={e.nomer_meja} kursi={e.jumlah_kursi} text={e.status.trimEnd()} status={e.status.trimEnd()} color={e.status.trimEnd() === "kosong" ? "bg-orange-100 border-orange-700 border-2" : "bg-gray-100"} textcolor={e.status.trimEnd() === "kosong" ? "text-orange-600" : "text-gray-500"} />
                    )}
                </div>
            </RadioGroup>
        </div>
    </form>
}