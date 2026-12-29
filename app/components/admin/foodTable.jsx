"use client"

import convertToMoney from "@/app/function/convert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Trash2 } from "lucide-react"

export default function FoodTable({ data }) {
    return <Table className="w-screen">
        <TableHeader>
            <TableRow>
                <TableHead className={`w-30`} >Dish</TableHead>
                <TableHead className={`w-10`} >Category</TableHead>
                <TableHead className={`w-10`} >Price</TableHead>
                <TableHead className={`w-7`} >Status</TableHead>
                <TableHead className={`w-12`} >Action</TableHead>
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
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <Button variant="outline">Update</Button>
                            <Button variant="destructive" size="icon-sm">
                                <Trash2 />
                            </Button>
                        </div>
                    </TableCell>
                </TableRow>
            )}
        </TableBody>
    </Table>
}