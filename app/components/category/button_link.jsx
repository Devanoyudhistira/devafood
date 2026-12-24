import Link from "next/link";
import { Button } from "../ui/button";

export default function Buttonlink({ link, name, active }) {
    const isactive = active == link
    return <Button size="sm" variant="secondary" className={`${isactive  ? "bg-orange-500 text-white" : "bg-accent" } font-semibold rounded-md`} >
        <Link className="size-full flex items-center justify-center" href={"/category?category=" + link} >{name}</Link>  </Button>
}