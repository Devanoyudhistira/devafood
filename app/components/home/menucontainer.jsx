"use client"
import { addorder } from "@/app/actions/crudorder"
import Foodcard from "./foodcard"
import { Plus_Jakarta_Sans } from "next/font/google"
import Toppick from "./top_pick"
import { Alatsi } from "next/font/google";
import Menuallcontainer from "./menu_all_container";
import supabase from "@/app/supabase/supabase"


const alatsi = Alatsi({ weight: "400" })
const jakarta = Plus_Jakarta_Sans()

export default function Menucontainer({ food, table, searchtrue,data,customertable }) {
  console.log(table)
  return (
    <div className={`w-full px-3 mt-4 flex flex-col  gap-y-2 gap-x-2 pb-10 ${jakarta.className}`} >
      <div>
        {!searchtrue && <h1 className={`text-2xl text-orange-400 capitalize font-semibold ${alatsi.className}`} > Top Picks on the table </h1>}
        <div className="flex items-center gap-6 pb-2 overflow-x-auto mt-2" >
          {!searchtrue ? food.slice(0, 3).map(e =>
            <Toppick customertable={customertable} table={table} key={e.id} id={e.id} harga={e.harga} topping={data} name={e.name} image={e.gambar ? e.gambar.trimEnd() : null} />
          ) : <h1 className="text-3xl font-semibold  text-orange-600" > your search result </h1> }
        </div>
      </div>
      {searchtrue ?
        <div>
          <Menuallcontainer searchtrue={true} table={table} topping={data} food={food} category={"Search result"} addorder={addorder} />
        </div>
        : <div>
          <h1 className={`text-2xl mb-3 text-orange-600 capitalize font-semibold ${alatsi.className}`} > Explore all items </h1>
          <Menuallcontainer customertable={customertable} table={table} topping={data} food={food} category={"makanan"} addorder={addorder} />
          <Menuallcontainer customertable={customertable} table={table} topping={data} food={food} category={"drink"} addorder={addorder} />
          <Menuallcontainer customertable={customertable} table={table} topping={data} food={food} category={"snack"} addorder={addorder} />
        </div>}
    </div>
  )
}