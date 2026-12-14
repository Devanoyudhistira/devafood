import Recipientpage from "@/app/components/recipient/recipientpage";
import supabase from "@/app/supabase/supabase";

export default async function Page(){
    const {data:recipient} = await supabase.schema("devafood").from("recipient").select("*,meja(nomer_meja)").eq("status","waiting")    
    return(
    <>
    <Recipientpage initialData={recipient} />
    </>)
}