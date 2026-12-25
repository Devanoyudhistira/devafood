import Order_card from "@/app/components/admin/order_card";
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
                {sended.map(e =>
                    <Order_card id={e.id} food={order} topping={topping} key={e.id} customername={e.table_id.name} table={e.table_id.nomer_meja} time={e.created_at} price={e.price} />
                )}
            </div>
            {/* <Recipientpage initialData={recipient} /> */}
        </>)
}
                // <div key={e.id} > {e.id}
                //     <ul>
                //         {getOrderItems(e.id).map(f =>
                //             <li key={f.id}>
                //                 {f.devafood.name} {f.quantity}
                //                 <div className="flex gap-2 items-center">
                //                     {getToppings(f.id).map(t =>
                //                         <span key={t.id} className="bg-orange-400">
                //                             {t.topping_id.nama}
                //                         </span>
                //                     )}
                //                 </div>
                //             </li>
                //         )}
                //     </ul>
                // </div>            
            {/* <Recipientpage initialData={recipient} /> */}