"use client"

import { addorder } from "@/app/actions/crudorder";
import Foodcard from "@/app/components/home/foodcard";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Buttonlink from "./button_link";
import Category_loading from "./category_loading";
import { Spinner } from "../ui/spinner";


export default function Categorywrapper({ data, topping, tabledata, category }) {

    const router = useRouter()
    const [isPending, changeurl] = useTransition()
    function changecategory(link) {
        changeurl(() => router.push("/category?category=" + link))
    }
    return <div>
        <div className="border-border gap-2 w-screen py-1 px-2 flex justify-center items-center " >
            <Buttonlink clickevent={changecategory} link={"makanan"} name={"foods"} active={category} />
            <Buttonlink clickevent={changecategory} link={"drink"} name={"drinks"} active={category} />
            <Buttonlink clickevent={changecategory} link={"snack"} name={"snacks"} active={category} />
        </div>
        <main>
            <div className="w-full px-2 flex justify-between mt-2" >
                <h1 className="font-semibold text-lg" > All food </h1>
                <h2 className="font-bold flex gap-2 items-center text-sm text-orange-500" > {isPending ? <Spinner /> : data.length} Items </h2>
            </div>
            <div className="mt-4 px-4 flex flex-col gap-2" >
                {!isPending ? data.map(e =>
                    <Foodcard topping={topping} table={tabledata.id} addorder={addorder} nama={e.name} id={e.id} image={e.gambar ? e.gambar.trimEnd() : null} harga={e.harga} desc={e.description} key={e.id} />
                ) : <Category_loading />}
            </div>
        </main>
    </div>
}