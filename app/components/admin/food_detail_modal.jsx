import Image from "next/image";
import { Badge } from "../ui/badge";
import convertToMoney from "@/app/function/convert";

export default function Fooddetailmodal({ image, name, price, topping, quantity, id }) {
    return (
        <div className="flex items-start justify-between px-4" >
            <div className="flex gap-1" >
                <Image alt="hh" src={image ? `https://bmqqribeuxnppfcxittg.supabase.co/storage/v1/object/public/devafood/${image}` : "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"} width={300} height={300} className="size-12 object-cover object-center rounded-lg" />
                <div className="flex flex-col " >
                    <h1 className="flex items-center gap-1" > {name} <span className="bg-orange-200 size-max px-1.5 rounded-2xl" > {quantity} </span>  </h1>
                    <div>
                        {topping.map(e => <Badge variant="outline" className={`bg-orange-300 text-orange-700 rounded-md`} key={e.id} >
                            {e.topping_id.nama}
                        </Badge>)}
                    </div>
                </div>
            </div>
            <div className="h-full flex flex-col justify-between " >                
                <h2 className="text-xl font-semibold text-orange-600" > {convertToMoney(price)} </h2>
            </div>
        </div>
    )
}