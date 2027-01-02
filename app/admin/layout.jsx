import { logoutadmin } from "../actions/auth";
import Footeradmin from "../components/admin/footer";
import { createClient } from "../supabase/server";
import supabase from "../supabase/supabase";
import { redirect } from "next/navigation";
import { People } from "react-bootstrap-icons";
export const metadata = {
    title: "Admin page",
    description: "page for admin",
};

export default async function Layoutadmin({ children }) {
    const supabaseserver = await createClient()
    const { data: user } = await supabaseserver.auth.getUser()
    const { data: admindata, error: adminerror } = await supabase.schema("devafood")
        .from("admin")
        .select("id")
        .eq("uuid", user?.user?.id).single();
    // if (!admindata) {
    //     redirect("/")
    // }
    return (
        <div className="w-screen overflow-hidden h-max pb-40 px-3 " >
            <nav className="w-full h-13 px-2 flex justify-between items-center  border-b border-orange-950 gap-4" >
                <div className="flex items-center" > 
                    <People size={25} />
                    <h1 className="text-xl font-extrabold text-orange-600" > devafood </h1>
                </div>
                <form action={logoutadmin}>
                    <button className="text-md font-medium items-center bg-orange-600 flex p-2" type="submit">Log out</button>
                </form>
            </nav>
            {children}
            <Footeradmin />
        </div>
    )
}