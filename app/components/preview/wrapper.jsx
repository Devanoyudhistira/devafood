"use client"
import Link from "next/link";
import { Button } from "../ui/button";
import Previewcard from "./previewcard";
import Totalprice from "./totalprice";
import { useState } from "react";
import supabase from "@/app/supabase/supabase";

export default function Wrapper({ data, topping, totalprice }) {

    const addorder = async function name(params) {
        const { data: devafood, error } = await supabase.schema("devafood").from("preview").select("*").eq("table", data.table)
        console.log(devafood)
    }

    // console.log(topping)
    function toppingcount(id) {
        const filtering = topping.filter(t => t.order_id == id)
        const finalfilter = filtering.length > 0 ? filtering : [0];
        if (filtering.length > 0) {
            return finalfilter.map((e) => e.topping_id.harga).reduce((r, t) => r + t)
        }
        return 0
    }
    const dataprice = data.map(e => ((e.devafood.harga + toppingcount(e.id)) * e.quantity))
    console.log(dataprice)
    console.log(dataprice.reduce((e,t) => e + t) )
    const [price, setprice] = useState(dataprice.reduce((e,t) => e + t) )

    return <div className="flex flex-col " >
        <div className="flex flex-col gap-2 mt-4" >
            <div className="w-full px-2 flex justify-between items-center" >
                <h1 className="text-lg font-bold" >Food you order</h1>
                <Link href={"/"} > <Button variant="outline" size="sm" className={`text-sm font-medium`} > + Add more </Button> </Link>
            </div>
            <div className="flex flex-col gap-2 items-center" >
                {data.map(e =>
                    <Previewcard setprice={setprice} price={price} oriquantity={e.quantity} key={e.id} id={e.id} foodname={e.devafood.name} image={e.devafood.gambar} toppinglist={topping} foodprice={e.devafood.harga} />
                )}
            </div>
        </div>
        <Totalprice price={price} />
        <Button onClick={addorder} variant="default" size="sm" className={`bg-orange-500 font-bold text-sm `} > Place order </Button>
    </div>
}