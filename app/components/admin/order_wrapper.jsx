"use client"

import { useEffect, useState } from "react"
import Order_card from "./order_card"
import supabase from "@/app/supabase/supabase";

export default function OrderWrapper({ data, topping, order }) {
    const getOrder = async (id) => {
        const { data, error } = await supabase
            .schema("devafood")
            .from("sended_order")
            .select(`*,table_id(nomer_meja,name)`)
            .eq("id", id)
            .single();

        console.log(data)

        console.log(error)

        return data;
    }
    const [orderdata, setorderdata] = useState(data)
    useEffect(() => {
        const channel = supabase
            .channel("cashier-orders")
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "devafood",
                    table: "sended_order"
                },
                async (payload) => {
                    if (payload.eventType === "INSERT") {
                        const newdata = await getOrder(payload.new.id)
                        setorderdata(prev => [...prev, newdata])
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    console.log(orderdata)



    return (
        orderdata.map(e =>
            <Order_card id={e.id} food={order} topping={topping} key={e.id} customername={e.table_id.name} table={e.table_id.nomer_meja} time={e.created_at} price={e.price} />
        )
    )
}