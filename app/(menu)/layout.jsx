import { Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata = {
  title: "Devano food",
  description: "A place that can make your heart happy ",
};

export default async function RootLayout({ children }) {
  const supabaseserver = await createClient()
  const { data } = await supabaseserver.auth.getUser()
  const { data: session } = await supabaseserver.auth.getSession()
  if (!session.session) {
    redirect("/table")
  }
  const { data: user } = await supabaseserver.auth.getUser()
  const { data: admindata, error: adminerror } = await supabase
    .schema("devafood").schema("devafood").from("admin")
    .select("id")
    .eq("uuid", user.user.id).single();
  if (admindata) {
    redirect("/admin")
  }
  const userid = data?.user.id
  console.log(userid)
  const { data: tabledata } = await supabase.schema("devafood").from("meja").select("nomer_meja").eq("uuid", userid).single()
  console.log(tabledata)
  return (
    <main className="flex flex-col items-center w-full h-auto pb-18">
      <Navbar logoutbutton={Logout} text={tabledata.nomer_meja} />
      <div className="w-full px-4 py-1 " >
        <form className="w-full px-5" >
          <label htmlFor="searchfood" className="flex ml-2 overflow-hidden items-center h-10 w-full justify-center shadow-xs shadow-gray-900/50 rounded-xl ">
            <div className=" rounded-tl-md text-gray-400 rounded-bl-md w-10 h-full flex items-center justify-center" >
              <Search size={20} />
            </div>
            <input placeholder="Search your foods" type="text" name="searchfood" id="searchfood" className="w-full pl-3 py-1 h-full bg-stone-100/15 border-orange-600 " />
          </label>
        </form>
      </div>            
      {children}
    </main>
  );
}
