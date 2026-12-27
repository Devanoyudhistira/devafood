"use client"


import { Button } from "@/components/ui/button"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"
import { RadioGroup } from "@/components/ui/radio-group"
import Toppingradio from "./topping_radio"
import convertToMoney from "@/app/function/convert"
import { useState } from "react"




export default function Modal_order({ open, setOpen, topping, id, table }) {
    const url = process.env.NEXT_PUBLIC_URL
    const [selectedtopping, setsellectedtopping] = useState([])
    const formdata = new FormData();
    selectedtopping.forEach((id) => {
        formdata.append("topping", id);
    });
    formdata.append("id", id)
    formdata.append("table", table)
    formdata.append("quantity", 1)


    const checkEvent = (e) => {
        if (selectedtopping.includes(e)) {
            setsellectedtopping((prev) => prev.filter((item) => item !== e));
            return
        }
        setsellectedtopping(prev => [...prev, e])
    }
    console.log(selectedtopping)

    const addfood = async () => {

        const response = await fetch(url + "api/orderadd", {
            method: "POST",
            body: formdata,
        });
        setsellectedtopping([])
    }
    return <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
        <DrawerContent>
            <DrawerHeader>
                <DrawerTitle className={`text-lg text-orange-500 font-semibold`} >confirm your order</DrawerTitle>
                <DrawerDescription className={`text-sm -mt-2 `} >Choose the topping</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
                <div className="rounded-2xl bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full">
                    <RadioGroup name="email" >
                        {topping.map(e =>
                            <Toppingradio setChecked={() => checkEvent(e.id)} key={e.id} id={e.id} name={e.nama} harga={convertToMoney(e.harga)} />
                        )}
                    </RadioGroup>
                </div>
            </div>
            <DrawerFooter>
                <Button onClick={addfood} className={`text-orange-700 capitalize bg-orange-300`} >Order food</Button>
            </DrawerFooter>
        </DrawerContent>
    </Drawer>

}