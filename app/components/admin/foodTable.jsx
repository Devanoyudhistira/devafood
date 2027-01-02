"use client"

import convertToMoney from "@/app/function/convert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Trash2 } from "lucide-react"
import Link from "next/link"
import supabase from "@/app/supabase/supabase"
import { toast, Toaster } from "../ui/toast"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { Spinner } from "../ui/spinner"
import { Pen } from "lucide-react"

export default function FoodTable({ data }) {
    const router = useRouter()
    const [pending, deletetransition] = useTransition()
    const deletedata = async (id) => {
        const { data, error: deleteerror } = await supabase.schema("devafood").from("food").delete().eq("id", id).select("name").single()
        if (deleteerror) {
            throw new Error("")
        }
        deletetransition(() =>
            router.push("/admin")
        )
        return data.name
    }
    const deletefunction = async (id) => toast.promise(deletedata(id), { error: "delete failed", loading: "loading...", success: (data) => `${data} succesfully deleted` })
    return <div className="flex h-full w-full overflow-hidden min-h-0 flex-col">
        <Toaster />
        <div className="min-h-0 flex-1 rounded-md  [&>div]:h-full [&>div]:overflow-auto">
            <Table className="w-full min-w-150">
                <TableHeader className="sticky top-0 z-10 bg-background shadow-[0_1px_0_var(--border)]">
                    <TableRow>
                        <TableHead>Dish</TableHead>
                        <TableHead className="w-28">Category</TableHead>
                        <TableHead className="w-32">Price</TableHead>
                        <TableHead className="w-28">Status</TableHead>
                        <TableHead className="w-36">Action</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {data.map(e =>
                        <TableRow key={e.id}>
                            <TableCell>{e.name}</TableCell>
                            <TableCell>
                                <Badge variant="outline" className={`capitalize font-semibold`}>{e.jenis}</Badge>
                            </TableCell>
                            <TableCell className={`font-bold text-orange-500`} >{convertToMoney(e.harga)}</TableCell>
                            <TableCell>
                                <Badge variant="outline" className={`text-sm font-medium bg-orange-300`} >{e.status}</Badge>
                            </TableCell>
                            <TableCell  >
                                <div className="flex items-center gap-2">
                                    <Link href={"admin/update/" + e.id} >
                                        <Button className={`rounded-md flex items-center gap-1 bg-orange-100 text-orange-600`} variant="outline"> Update <Pen className="size-4" /> </Button>
                                    </Link>
                                    <Button disabled={pending} onClick={() => deletefunction(e.id)} className={`rounded-md`} variant="destructive" size="icon-sm">
                                        {pending ? <Spinner /> : <Trash2 />}
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    </div>
}