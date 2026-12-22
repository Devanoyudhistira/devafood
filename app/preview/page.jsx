

import { ArrowLeft } from "react-bootstrap-icons";
import { deleteorder } from "../actions/crudorder";
import Footer from "../components/Footer";
import Foodcontain from "../components/preview/foodpreviewcontain";

import supabase from "../supabase/supabase";
import Link from "next/link";
import { createClient } from "../supabase/server";
import { Utensils } from "lucide-react";
import Navbar from "../components/preview/navbar";
import { Button } from "../components/ui/button";
import Previewcard from "../components/preview/previewcard";
import { Plus_Jakarta_Sans } from "next/font/google";
import Totalprice from "../components/preview/totalprice";
const jakarta = Plus_Jakarta_Sans({ weight: "500" })

export default async function Page() {
    const supabaseserver = await createClient()
    const { data: user } = await supabaseserver.auth.getUser()
    const { data: table } = await supabase.schema("devafood").from("meja").select("*").eq("uuid", user.user.id).single()
    const { data } = await supabase.schema("devafood").from("preview").select("id,*,devafood(id,name,gambar,harga)").eq("table", table.id).order("id", { ascending: true })
    const { data: topping, error } = await supabase.schema("devafood").from("topping_preview").select("*,topping_id(nama,harga,id)").in("order_id", data.map(e => e.id))
    console.log(topping)
    const totalprice = data.reduce((acc, current) => {return acc + current.devafood.harga;}, 0) + topping.reduce((acc, current) => {return acc + current.topping_id.harga}, 0)    
    return (
        <main className={"w-full flex flex-col  " + jakarta.className} >
            <Navbar tablenumber={table.nomer_meja} />
            <div className="flex flex-col gap-2 mt-4" >
                <div className="w-full px-2 flex justify-between items-center" >
                    <h1 className="text-lg font-bold" >Food you order</h1>
                    <Link href={"/"} > <Button variant="outline" size="sm" className={`text-sm font-medium`} > + Add more </Button> </Link>
                </div>
                <div className="flex flex-col gap-2 items-center" >
                    {data.map(e =>
                        <Previewcard key={e.id} id={e.id} foodname={e.devafood.name} image={e.devafood.gambar} toppinglist={topping} foodprice={e.devafood.harga} />
                    )}
                </div>
            </div>
            <Totalprice price={totalprice} />
            <Button variant="default" size="sm" className={`bg-orange-500 font-bold text-sm `} > Place order </Button>
        </main>
    )
}