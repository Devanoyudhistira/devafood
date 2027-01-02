
import Link from "next/link"
import Foodcard from "../components/foodmanage/foodcard"
import supabase from "../supabase/supabase"
import { ForkKnife } from "react-bootstrap-icons"
import { deletefood } from "../actions/foodcrud"
import Toppick from "../components/home/top_pick"
import FoodTable from "../components/admin/foodTable"
import { Plus } from "lucide-react"

export default async function page() {
    const { data: food } = await supabase.schema("devafood").from("food").select("*")
    const { data: topping } = await supabase.schema("devafood").from("toppings").select("*")
    return (
        <div className="fixed inset-0 flex flex-col overflow-hidden px-3">
            <div className="flex lg:h-140 h-170 w-full flex-col overflow-hidden px-3">
                <div className="flex shrink-0 justify-between">
                    <div className="flex mt-10 justify-between" >
                        <h1 className="text-3xl font-extrabold text-orange-600 flex items-center mt-4 gap-3" > devafood <ForkKnife color="orange" size={30} /> </h1>
                        <Link className="self-end " href={"/admin/create"} >
                            <button className="flex items-center justify-between bg-orange-600 lg:mr-0 mr-10 rounded-xl px-2 py-1" >
                                <Plus className="size-4 lg:size-6" color="white" /> <span className="lg:text-xl text-xs  font-semibold text-white w-max capitalize" >Create new menu</span>
                            </button>
                        </Link>
                    </div>
                </div>

                <main className="min-h-0 w-full flex-1 overflow-hidden py-4">
                    <FoodTable data={food} />
                </main>
            </div>
        </div>
    )
}