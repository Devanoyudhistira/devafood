import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import * as motion from "motion/react-client"
import { Search } from "react-bootstrap-icons";
import Link from "next/link";
import { headers } from "next/headers";
import Linknavigate from "../components/home/linkheader";
import { createClient } from "../supabase/server";
import supabase from "../supabase/supabase";
import { redirect } from "next/navigation";
import Orderadd from "../components/flashmessage/orderadd";
import Navbar from "../components/home/navbar";
import { Logout } from "../actions/tableauth";


const jakarta = Plus_Jakarta_Sans({})
const inter = Inter({ weight: "600" })

export const metadata = {
  title: "Devano food",
  description: "A place that can make your heart happy ",
};

export default async function RootLayout({ children }) {
  const supabaseserver = await createClient()
  const { data } = await supabaseserver.auth.getUser()
  const userid = data?.user?.id
  const { data: session } = await supabaseserver.auth.getSession()
  const { data: user } = await supabaseserver.auth.getUser()
  const { data: admindata, error: adminerror } = await supabase
    .schema("devafood").schema("devafood").from("admin")
    .select("id")
    .eq("uuid", user?.user?.id).single();
  if (admindata) {
    redirect("/admin")
  }  
  const { data: tabledata } = await supabase.schema("devafood").from("meja").select("nomer_meja,uuid,status,name").eq("uuid", userid ? userid : "" ).single()  
  const customerstatus = tabledata ? tabledata.status === "kosong" : true
  return (
    <main className="flex flex-col  items-center w-full h-auto pb-18">
      <Navbar tablenumber={tabledata?.nomer_meja} name={tabledata?.name} customerstatus={customerstatus} session={session} logoutbutton={Logout}
        // text={tabledata.nomer_meja} 
        text={"tabledata.nomer_meja"}
      />

      {children}
    </main>
  );
}
