import Link from "next/link";
import Navbar from "../components/home/navbar";
import { createClient } from "../supabase/server";
import supabase from "../supabase/supabase";
import { redirect } from "next/navigation";
import { Button } from "../components/ui/button";

export const metadata = {
    title: "Your order",
    description: "devano food menu",
};

export default async function layout({ children }) {
    const supabaseserver = await createClient()
    const { data } = await supabaseserver.auth.getUser()
    const { data: session } = await supabaseserver.auth.getSession()
    if (!session.session) {
        redirect("/table")
    }
    const userid = data?.user.id
    const { data: tabledata } = await supabase.schema("devafood").from("meja").select("*").eq("uuid", userid).single()
    const { data: name } = await supabase.schema("devafood").from("preview").select("id").eq("table", tabledata.id).order("id", { ascending: true })
    return (
        <>
            <Navbar link={true} name={tabledata.name} count={name.length} tablenumber={tabledata.nomer_meja} />
            <div className="w-full px-2 flex justify-between items-center " >
                <h1 className="text-lg font-bold" >Food you order</h1>
                <Link href={"/"} > <Button variant="outline" size="sm" className={`text-sm font-medium`} > + Add more </Button> </Link>
            </div>
            {children}
        </>
    )
}