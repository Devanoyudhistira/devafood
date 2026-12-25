"use client"
import convertToMoney from "@/app/function/convert";
import { Badge } from "../ui/badge";
import moment from "moment";
import { Button } from "../ui/button";
import { Utensils } from "lucide-react";
import { UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import Drawerdetail from "./drawer_detail";

export default function Order_card({ customername, price, table, time,food,topping,id }) {
        const getOrderItems = (orderId) => {
        return food.filter(r => r.order_id === orderId)
    }        
    const [opendetail,setdetail] = useState(false)
    return <div className={`flex flex-col gap-1 w-full px-2 py-1 border border-border shadow-accent shadow-2xs rounded-lg`}  >
        <div className="w-full flex items-center gap-2 justify-between" >
            <div className="" >
                <h2 className="font-medium text-xl" > {customername} </h2>
                <h4 className="-mt-2" > {moment(time).fromNow()} </h4>
            </div>
            <Badge className={`-mt-2 bg-orange-100 text-sm text-orange-600 rounded-md`}  > table {table} </Badge>
        </div>
        <div className="flex w-full justify-between" >
            <Button onClick={() => setdetail(true) } variant="outline" className={`bg-orange-300 text-orange-600 flex items-center gap-1 w-max  rounded-md`} > Order <UtensilsCrossed /> </Button>
            <h2 className="self-end text-xl font-semibold text-orange-700" > {convertToMoney(price)} </h2>
        </div>
        <Drawerdetail id={id} topping={topping} foodarray={getOrderItems(id)} open={opendetail} setOpen={setdetail} table={table} />
    </div>
}