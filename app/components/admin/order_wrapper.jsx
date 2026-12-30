"use client"

import { useState } from "react"
import Order_card from "./order_card"

export default function OrderWrapper({ data,topping,order }) {
    const [orderdata,setorderdata] = useState(data)
    return (
        orderdata.map(e =>
            <Order_card id={e.id} food={order} topping={topping} key={e.id} customername={e.table_id.name} table={e.table_id.nomer_meja} time={e.created_at} price={e.price} />
        )
    )
}