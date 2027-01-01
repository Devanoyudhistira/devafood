import convertToMoney from "@/app/function/convert";
import Link from "next/link";
import { Box2 } from "react-bootstrap-icons";
import { Button } from "../ui/button";
import { Utensils } from "lucide-react";

export default function Totalprice({ price,condition }) {
    return (
        <div className="flex flex-col gap-1 self-center w-[87%] my-2 h-max py-2 bg-stone-200 rounded-xl " >
            {!condition ? <div className="flex flex-col gap-2 items-center px-2" >
                <div className="rounded-lg p-1.5 bg-orange-500 size-max" >
                    <Utensils className="size-6" />
                </div>
                <h1 className="font-semibold text-lg" > you not choose any food yet </h1>
                <Link href={"/"} >
                    <Button variant="outline" className={`bg-orange-500 capitalize font-semibold`} size="lg" > Order your food  </Button>
                </Link>
            </div> :
                <>
                    <div className="w-full flex  justify-between px-2 items-center font-light text-sm text-gray-700" >
                        <h3> Subtotal </h3>
                        <span> {convertToMoney(price)} </span>
                    </div>
                    <div className="w-full  flex justify-between px-2 items-center font-light text-sm text-gray-700" >
                        <h3> Service Fee </h3>
                        <span> 1.99 </span>
                    </div>
                    <div className="w-full flex  justify-between px-2 items-center font-semibold text-sm " >
                        <h3> Total </h3>
                        <span className="text-orange-500" > {convertToMoney(price + 2)} </span>
                    </div>
                </>
            }
        </div>
    )
}