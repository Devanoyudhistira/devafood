"use client"

import { Search } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../ui/input-group"
import { Label } from "../ui/label"
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowReturnLeft } from "react-bootstrap-icons";

export default function Searchgroup({ searchfunc, namechange, issearching }) {
    return (
        <form onSubmit={(e) => searchfunc(e)} className="w-full flex items-center gap-2 px-1">
            {issearching && <Button variant="outline" size="icon-sm" >
                <Link className="size-full flex items-center justify-center" href={"/"} > <ArrowReturnLeft/> </Link>
            </Button>}
            <InputGroup className="w-full py-4 h-11 px-2">
                <InputGroupInput
                    onChange={e => namechange(e.target.value)}
                    placeholder="Search your food..."
                />
                <InputGroupButton
                    type="submit"
                    variant="ghost"
                    size="sm-icon"
                    className="py-2 my-2 bg-transparent">
                    <Search className="size-5" />
                </InputGroupButton>
            </InputGroup>
        </form>
    );
}