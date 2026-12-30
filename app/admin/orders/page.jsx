import Order_card from "@/app/components/admin/order_card";
import OrderWrapper from "@/app/components/admin/order_wrapper";
import Recipientpage from "@/app/components/recipient/recipientpage";
import supabase from "@/app/supabase/supabase";
import { Alatsi } from "next/font/google";

const alatsi = Alatsi({weight:"400"})

export default async function Page() {
    const { data: sended } = await supabase.schema("devafood").from("sended_order").select("*,table_id(nomer_meja,name)")
    const id = sended.map(e => e.id)
    const { data: order, error } = await supabase.schema("devafood").from("order").select("*,devafood(name,harga,gambar)").in("order_id", id)
    const { data: topping, error: topping_error } = await supabase.schema("devafood").from("topping_order").select("*,topping_id(nama)").in("order_id", order.map(e => e.id))

    return (
        <>
            <div className={"w-screen px-2 mt-3 flex flex-col gap-2 " + alatsi.className} >
              <OrderWrapper order={order} data={sended} topping={topping} />
            </div>        
        </>)
}
        