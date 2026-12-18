import { Plus_Jakarta_Sans } from "next/font/google";
import Foodcard from "./foodcard";

const jakarta = Plus_Jakarta_Sans()
export default function Menuallcontainer({ category, food, addorder,topping }) {
    return <div className="gap-4 mt-2 flex flex-col" >
        <h1 className={`${jakarta.className} text-xl mt-2 -mb-1.5 capitalize font-bold`} > {category == "makanan" ? "food" : category} </h1>
        {food.filter(e => e.jenis == category).slice(0, 3).map(
            e => <Foodcard topping={topping} addorder={addorder} nama={e.name} id={e.id} image={e.gambar ? e.gambar.trimEnd() : null} harga={e.harga} desc={e.description} key={e.id} />
        )}
    </div>
}