import { redirect } from "next/navigation";

export default function Layout({children}){
    return (
        <div> {children} </div>
    )
    

}