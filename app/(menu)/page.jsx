import Image from "next/image";
import { Search } from "react-bootstrap-icons";
import Footer from "../components/Footer";
import supabase from "@/supabase/supabase";
import Menucontainer from "../components/home/menucontainer";
import { Button } from "@/components/ui/button"
import { LocateIcon } from "lucide-react";
import { Table } from "lucide-react";
import { MapPin } from "lucide-react";
import { Utensils } from "lucide-react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { createClient } from "../supabase/server";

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


export default async function Home() {

    // await new Promise((resolve) => setTimeout(resolve, 20000));

  
  const supabaseserver = await createClient()
  const { data } = await supabase.schema("devafood").from("food").select("*")
  const { data: userdata } = await supabaseserver.auth.getUser()
  /** @type {Food[]} */
  const food = data ?? []
  const userid = userdata?.user?.id
  const { data: tabledata } = await supabase.schema("devafood").from("meja").select("nomer_meja,uuid,status,id").eq("uuid", userid).single()
  const customertable = tabledata ? tabledata.status === "kosong" : true
  return (
    <>
      <div className="w-full flex flex-col gap-2 px-2 py-1 " >
        <form className="w-full px-1" >
          <label htmlFor="searchfood" className="flex ml-2  overflow-hidden items-center h-10 w-full justify-center shadow-xs shadow-gray-900/50 rounded-xl ">
            <div className=" rounded-tl-md text-gray-400 rounded-bl-md w-10  h-full flex items-center justify-center" >
              <Search size={20} />
            </div>
            <input placeholder="Search your foods" type="text" name="searchfood" id="searchfood" className="w-full pl-3 py-1 h-full bg-stone-100/15 border-orange-600 " />
          </label>
        </form>
        {customertable &&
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
      </div>
      <Menucontainer table={tabledata?.id} food={food} />
    </>
  );
}

