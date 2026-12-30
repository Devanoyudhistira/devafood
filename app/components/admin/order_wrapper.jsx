"use client"

import { useEffect, useState } from "react"
import Order_card from "./order_card"
import supabase from "@/app/supabase/supabase";

export default function OrderWrapper({ data, topping, order }) {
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
                (payload) => {
                    console.log(payload);
                    // Update your order state here
                    // INSERT, UPDATE, DELETE
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);
    return (
        orderdata.map(e =>
            <Order_card id={e.id} food={order} topping={topping} key={e.id} customername={e.table_id.name} table={e.table_id.nomer_meja} time={e.created_at} price={e.price} />
        )
    )
}