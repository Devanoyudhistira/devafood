import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
    FieldTitle,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { UtensilsCrossed } from "lucide-react"
import { Checkbox } from "../ui/checkbox"


export default function Toppingradio({ name, harga, id,setChecked,checked }) {
    return <FieldLabel className={`border-2 w-full px-0 py-0 border-orange-700 gap-0 bg-orange-100 has-disabled:bg-accent has-enabled:hover:bg-orange-200 has-disabled:hover:bg-gray-100 h-max flex-row flex has-data-checked:bg-orange-500/60 hover:bg-orange-300`} htmlFor={id}>
        <Field className={"gap-2"} orientation="horizontal">
            <FieldContent className={`flex flex-row w-full justify-between items-center`} >
                <h1> {name} </h1>
                <h1> {harga} </h1>
            </FieldContent>
            <Checkbox checked={checked} onCheckedChange={setChecked}  className={"data-checked:bg-orange-600 data-checked:border-orange-800 "} value={name} id={id} />
        </Field>
    </FieldLabel>
}