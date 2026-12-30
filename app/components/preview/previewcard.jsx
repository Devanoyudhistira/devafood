"use client"

import Image from "next/image"
import { Badge } from "../ui/badge"
import convertToMoney from "@/app/function/convert"
import Quantitybutton from "./quantity"
import supabase from "@/app/supabase/supabase"
import { useEffect, useRef, useState } from "react"
import { Button } from "../ui/button"
import { Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { Spinner } from "../ui/spinner"
import { toast } from "../ui/toast"

export default function Previewcard({ foodname, image, foodprice, toppinglist, id, oriquantity, setprice, price }) {
    console.log(foodprice)

    const router = useRouter()
    const [quantity, setquantity] = useState(oriquantity)
    const [loading, setloading] = useState(false)
    const timeoutRef = useRef(null);
    function handleQuantityChange(value, plus) {
        const newQuantity = Math.max(1, value);

        setquantity(newQuantity);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }



        timeoutRef.current = setTimeout(async () => {
            const { error } = await supabase.rpc("increment_quantity", { food_id: id, ammount: newQuantity })
            console.log(error)
        }, 700);
        if (plus) {
            setprice(price + (foodprice + toppingprice))
        }
        else {
            quantity > 1 && setprice(price - (foodprice + toppingprice))
        }
    }

    const deletepreview = async (id) => {
        setloading(true)
        try {
            const { data, error } = await supabase.schema("devafood").from("preview").delete().eq("id", id).select("quantity").single()
            setprice(price - ((foodprice + toppingprice) * data.quantity))
            toast.add({ type: "success", description: "food succesfully deleted" })
        } catch (error) {
            throw new error("Failed to delete food")
            toast.add({ type: "error", description: "failed to delete food" })
        } finally {
            setloading(false)
        }
        router.refresh()
    }

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);


    const toppingprice = toppinglist.filter(e => id === e.order_id).reduce((acc, current) => { return acc + current.topping_id.harga }, 0)
    return <div className="flex w-[93%] gap-2  justify-between items-start border border-border px-2 py-3 shadow-accent-foreground shadow-2xs rounded-lg" >
        <Image alt="hh" src={image ? `https://bmqqribeuxnppfcxittg.supabase.co/storage/v1/object/public/devafood/${image}` : "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"} width={300} height={300} className="size-20 object-cover object-center rounded-lg" />
        <div className="flex w-full h-max items-center justify-between" >
            <div>
                <h1 className="text-lg font-semibold capitalize" > {foodname} </h1>
                <div className="flex flex-wrap gap-1 items-center" >
                    {toppinglist.map(e =>
                        id === e.order_id && <Badge key={e.id} className={`bg-orange-200 text-orange-700 flex items-center justify-center font-medium`} >{e.topping_id.nama} </Badge>
                    )}
                </div>
                <Quantitybutton addquantity={() => handleQuantityChange(quantity + 1, true)}
                    reducequantity={() => handleQuantityChange(quantity - 1, false)} number={quantity} />
            </div>
        </div>
        <div className=" flex flex-col justify-between " >
            <h2 className="text-lg font-bold text-orange-600" > {convertToMoney(quantity * (foodprice + toppingprice))} </h2>
            <Button onClick={() => deletepreview(id)} disabled={loading} size="icon-sm" variant="outline" className={`bg-orange-300 disabled:bg-black disabled:text-orange-600 rounded-md mt-6`} >
                {loading ? <Spinner className={`size-4`} /> : <Trash2 className="size-4" />}  </Button>
        </div>
    </div>
}