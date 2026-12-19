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




export default function Modal_order({open,setOpen,topping}) {    

    const [selectedtopping,setsellectedtopping] = useState("")
    console.log(selectedtopping)
    return <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>        
        <DrawerContent>
            <DrawerHeader>
                <DrawerTitle>Drawer</DrawerTitle>
                <DrawerDescription>Drawer with a swipe handle.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
                <div className="rounded-2xl bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full">
                <RadioGroup name="email" value={selectedtopping} onValueChange={setsellectedtopping}>
                    {topping.map(e => 
                    <Toppingradio  key={e.id} id={e.id} name={e.nama} harga={convertToMoney(e.harga)} />
                    )}
                </RadioGroup>
                </div>
            </div>
            <DrawerFooter>
                <DrawerClose render={<Button className={`text-orange-700 capitalize bg-orange-300`} >Order food</Button>} />
            </DrawerFooter>
        </DrawerContent>
    </Drawer>

}