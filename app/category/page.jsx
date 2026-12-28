import { addorder } from "@/app/actions/crudorder";
import Foodcard from "@/app/components/home/foodcard";
import { createClient } from "@/app/supabase/server";
import supabase from "@/app/supabase/supabase";
import Buttonlink from "../components/category/button_link";
import Navbar from "../components/home/navbar";
import Categorywrapper from "../components/category/wrapper";

export default async function Page({ searchParams }) {
    const { category } = await searchParams    
    const supabaseserver = await createClient()
    const { data: userdata } = await supabaseserver.auth.getUser()
    const userid = userdata?.user?.id
    const { data: tabledata } = await supabase.schema("devafood").from("meja").select("nomer_meja,uuid,status,id").eq("uuid", userid).single()
    const { data, error } = await supabase.schema("devafood").from("food").select("*").eq("jenis", category)
    const { data: topping } = await supabase.schema("devafood").from("toppings").select("*")

    return <Categorywrapper data={data} category={category} topping={topping} tabledata={tabledata} />
}