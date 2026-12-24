import { addorder } from "@/app/actions/crudorder";
import Foodcard from "@/app/components/home/foodcard";
import { createClient } from "@/app/supabase/server";
import supabase from "@/app/supabase/supabase";
import Buttonlink from "../components/category/button_link";
import Navbar from "../components/home/navbar";

export default async function Page({ searchParams }) {
    const { category } = await searchParams
    console.log(category)
    const supabaseserver = await createClient()
    const { data: userdata } = await supabaseserver.auth.getUser()
    const userid = userdata?.user?.id
    const { data: tabledata } = await supabase.schema("devafood").from("meja").select("nomer_meja,uuid,status,id").eq("uuid", userid).single()
    const { data, error } = await supabase.schema("devafood").from("food").select("*").eq("jenis", category)
    const { data: topping } = await supabase.schema("devafood").from("toppings").select("*")

    return <div>
        
        <div className="border-border gap-2 w-screen py-1 px-2 flex justify-center items-center " >
            <Buttonlink link={"makanan"} name={"foods"} active={category} />
            <Buttonlink link={"drink"} name={"drinks"} active={category} />
            <Buttonlink link={"snack"} name={"snacks"} active={category} />
        </div>
        <main>
            <div className="w-full px-2 flex justify-between mt-2" >
                <h1 className="font-semibold text-lg" > All food </h1>
                <h2 className="font-bold text-sm text-orange-500" > {data.length} Items </h2>
            </div>
            <div className="mt-4 px-4 flex flex-col gap-2" >
                {data.map(e =>
                    <Foodcard topping={topping} table={tabledata.id} addorder={addorder} nama={e.name} id={e.id} image={e.gambar ? e.gambar.trimEnd() : null} harga={e.harga} desc={e.description} key={e.id} />
                )}
            </div>
        </main>
    </div>
}