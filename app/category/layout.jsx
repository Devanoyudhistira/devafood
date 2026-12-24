import Navbar from "@/app/components/home/navbar";
import { createClient } from "../supabase/server";
import supabase from "../supabase/supabase";
import { Logout } from "../actions/tableauth";
import Link from "next/link";
import { Button } from "../components/ui/button";
import { Utensils } from "lucide-react";
import { MapPin } from "lucide-react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Buttonlink from "../components/category/button_link";

const inter = Inter({ weight: "600" })
const jakarta = Plus_Jakarta_Sans({ weight: "600" })

export default async function Layout({ children, }) {
    const supabaseserver = await createClient()
    const { data } = await supabaseserver.auth.getUser()
    const userid = data?.user.id
    const { data: session } = await supabaseserver.auth.getSession()
    // if (!session.session) {
    //   redirect("/table")
    // }
    const { data: user } = await supabaseserver.auth.getUser()
    const { data: admindata, error: adminerror } = await supabase
        .schema("devafood").schema("devafood").from("admin")
        .select("id")
        .eq("uuid", user.user.id).single();
    if (admindata) {
        redirect("/admin")
    }
    const { data: tabledata } = await supabase.schema("devafood").from("meja").select("nomer_meja,uuid,status").eq("uuid", userid).single()
    const customerstatus = tabledata.status === "kosong"
    return (
        <div>
            <Navbar link={true} tablenumber={tabledata.nomer_meja} customerstatus={customerstatus} session={session} logoutbutton={Logout} />
            {customerstatus &&
                <div className="w-[93%] self-center min-h-32 py-1 max-h-max bg-orange-200 px-2 flex flex-col gap-1 rounded-lg" >
                    <div className={`${inter.className} px-4`} >
                        <h1 className="text-[15px] Font-semibold " >Where should we bring your order</h1>
                        <p className="text-sm font-medium text-gray-100" > Enter your address or your table number to pick so we can deliver your food </p>
                    </div>
                    <div className={`w-full mt-2 self-end text-xs flex justify-evenly items-center ${jakarta.className} `} >
                        <Link href={"/table"} >
                            <Button variant="secondary" className={"bg-orange-500 hover:bg-orange-400 font-semibold"} >
                                <Utensils /> Enter Table
                            </Button>
                        </Link>
                        <Button variant="secondary" className={`font-semibold`} >
                            <MapPin /> Enter address
                        </Button>
                    </div>
                </div>
            }

            {children}
        </div>
    )


}