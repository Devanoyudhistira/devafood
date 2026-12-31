import { Plus_Jakarta_Sans } from "next/font/google";
import Foodcard from "./foodcard";
import Link from "next/link";

const jakarta = Plus_Jakarta_Sans()
export default function Menuallcontainer({ category, food, addorder, topping, table, searchtrue = false, customertable }) {
    return <div className="gap-4 mt-2 flex flex-col" >

        <div className="w-full items-center flex justify-between px-1" >
            {!searchtrue && <h1 className={`${jakarta.className} text-xl mt-2 -mb-1.5 capitalize font-bold`} > {category == "makanan" ? "food" : category} </h1>}
            {!searchtrue && <Link href={"/category?category=" + category} className="text-xl font-semibold text-orange-600 capitalize" > See all </Link>}
        </div>
        {
            (searchtrue
                ? food
                : food.filter(e => e.jenis == category).slice(0, 3)
            ).map(e => (
                <Foodcard
                    customertable={customertable}
                    topping={topping}
                    table={table}
                    addorder={addorder}
                    nama={e.name}
                    id={e.id}
                    image={e.gambar ? e.gambar.trimEnd() : null}
                    harga={e.harga}
                    desc={e.description}
                    key={e.id}
                />
            ))
        }
    </div>
}