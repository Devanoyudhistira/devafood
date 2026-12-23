import Tablenav from "../components/table/tablenavbar";
import { createClient } from "../supabase/server"
import { redirect } from "next/navigation"
import supabase from "../supabase/supabase";

export const metadata = {
  title: "table selection",
  description: "choose the best table for you",
};

export default async function Layout({ children }) {
  const supabaseserver = await createClient()
  const { data } = await supabaseserver.auth.getUser()  
  const userid = data?.user?.id
  const { data: tabledata } = await supabase.schema("devafood").from("meja").select("nomer_meja,uuid,status").eq("uuid", userid).single()
  const customerstatus = tabledata ? tabledata.status === "kosong" : true
  if (!customerstatus) {
    redirect("/")
  }
  return <>
    <Tablenav />
    {children}
  </>
}