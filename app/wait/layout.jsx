import supabase from "../supabase/supabase";
import { createClient } from "../supabase/server";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Waiting",
  description: "Waiting till the food is ready",
};

export default async function Layout({ children }) {
  const supabaseserver = await createClient()
  const { data: user } = await supabaseserver.auth.getUser()
  const { data: table } = await supabase.schema("devafood").from("meja").select("*").eq("uuid", user.user.id).single()
  // const { data: recipient } = await supabase.schema("devafood").from("recipient").select("*").eq("meja", table.id).single()  
  return (<>
    {children}
  </>)
}