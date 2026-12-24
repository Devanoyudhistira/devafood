"use client"

import Image from "next/image"
import { Badge } from "../ui/badge"
import convertToMoney from "@/app/function/convert"
import Quantitybutton from "./quantity"
import supabase from "@/app/supabase/supabase"
import { useEffect, useRef, useState } from "react"

export default function Previewcard({ foodname, image, foodprice, toppinglist, id, oriquantity, setprice, price }) {


    const [quantity, setquantity] = useState(oriquantity)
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
        if (value > 1) {
            setprice(plus ? price + (foodprice + toppingprice) : price - (foodprice + toppingprice))
        }
    }

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);


    const toppingprice = toppinglist.filter(e => id === e.order_id).reduce((acc, current) => { return acc + current.topping_id.harga }, 0)
    console.log(foodprice + toppingprice)
    return <div className="flex w-[93%] gap-2  justify-between border border-border px-2 py-3 shadow-accent-foreground shadow-2xs rounded-lg" >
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
            <h2 className="text-lg font-bold" > {convertToMoney(quantity * (foodprice + toppingprice))} </h2>
        </div>

    </div>
}