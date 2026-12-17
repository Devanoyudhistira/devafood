import { Dot } from "react-bootstrap-icons";
import Tableinput from "@/components/table/tableinput"
import Optiondinner from "../components/table/optiondinner";
import * as motion from "motion/react-client"
import { Bag } from "react-bootstrap-icons"
import { ForkKnife } from "react-bootstrap-icons"
import Link from "next/link";
import supabase from "../supabase/supabase";
import Tableform from "../components/table/tableform";
export const dynamic = "force-dynamic"



export default async function Page() {
    const { data } = await supabase.schema("devafood").from("meja").select("*").order("nomer_meja", { ascending: true })
    return (
        <main className="px-1 pb-10 flex flex-col items-center" >
            <div className="flex flex-col px-4 mt-4 w-full " >
              <Tableform data={data}/>
           
            </div>
        </main>
    )
}