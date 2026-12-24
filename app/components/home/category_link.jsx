"use client"

import Link from "next/link"
import * as motion from "motion/react-client"
import { usePathname } from "next/navigation"



export default function CategoryLink({ name,link }) {
    const pathname = usePathname()
    function colorlink(link) {
        if (pathname === link) {
            return "from-orange-700 to-yellow-500"
        }
        return "text-orange-900 rounded-2xl from-orange-100 to-yellow-50 "
    }
    return <motion.button whileTap={{ scale: 0.8 }} >
        <Link href={link} className={`w-max px-3 py-1 flex justify-center items-center bg-linear-to-tl rounded-2xl ${colorlink("/")} font-semibold text-lg`} >
            {name}
        </Link>
    </motion.button>
}