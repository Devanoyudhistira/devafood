import supabase from "@/supabase/supabase";
import Image from "next/image";
import { Search } from "react-bootstrap-icons";
import Footer from "../components/Footer";
import Menucontainer from "../components/home/menucontainer";
import { Button } from "@/components/ui/button"
import { LocateIcon } from "lucide-react";
import { Table } from "lucide-react";
import { MapPin } from "lucide-react";
import { Utensils } from "lucide-react";
import Link from "next/link";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { createClient } from "../supabase/server";
import WrapperMenu from "../components/home/wrapper_menu";

const inter = Inter({ weight: "600" })
const jakarta = Plus_Jakarta_Sans({})

/**
 * @typedef {Object} Food
 * @property {number} id
 * @property {string} name
 * @property {string} status
 * @property {number} harga
 * @property {string} description
 * @property {string} jenis
 * @property {string} gambar
 * @property {string} created_at
 */


// await new Promise((resolve) => setTimeout(resolve, 20000));
export default async function Home({ searchParams }) {
  const { searchquery } = await searchParams
  const supabaseserver = await createClient()
  let alldata = await supabase.schema("devafood").from("food").select("*")
  if (searchquery) {
    alldata = await supabase.schema("devafood").from("food").select("*").ilike("name", `%${searchquery}%`);
    console.log(alldata.data)
  }
  const { data: topping } = await supabase.schema("devafood").from("toppings").select("*")

  const { data: userdata } = await supabaseserver.auth.getUser()
  /** @type {Food[]} */
  const food = alldata.data ?? []
  const userid = userdata?.user?.id
  const { data: tabledata } = await supabase.schema("devafood").from("meja").select("nomer_meja,uuid,status,id").eq("uuid", userid).single()
  const customertable = tabledata ? tabledata.status === "kosong" : true
  // console.log(tabledata)
  const { data: preview,error:previewerror } = await supabase.schema("devafood").from("sended_order").select("*").eq("table_id", tabledata.id).order('created_at', { ascending: false }).limit().single()  
  // console.log(preview)
  // console.log(previewerror)
  return (
    <>
      <WrapperMenu tabledata={tabledata?.id} topping={topping} customertable={customertable} preview={preview} food={food} searchquery={searchquery} />
    </>
  );
}

