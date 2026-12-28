import Link from "next/link";
import { Button } from "../ui/button";

export default function Buttonlink({ link, name, active,clickevent }) {
    const isactive = active == link
    return <Button size="sm" onClick={() => clickevent(link) } variant="secondary" className={`${isactive ? "bg-orange-500 text-white" : "bg-accent"} font-semibold rounded-md`} > {name}  </Button >
}