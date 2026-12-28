import { Skeleton } from "../ui/skeleton"

export default function Category_loading() {
    const arr = Array(10).fill("s")
    return <div className="w-full flex gap-3 px-5 flex-col items-center justify-center" >
        {arr.map((e, i) =>
            <div key={i} className={`w-full rounded-xl py-2 px-2 h-40 bg-gray-200 gap-4 flex items-center`} >
                <Skeleton className={`size-25`} > </Skeleton>
                <div className="self-start h-full" >
                    <Skeleton className={`h-4 w-40`} > </Skeleton>
                    <div className="flex flex-row mt-3 gap-2 items-center flex-nowrap" >
                        <Skeleton className=" gap-2 h-4 w-10" ></Skeleton>
                        <Skeleton className=" gap-2 h-4 w-10" ></Skeleton>
                        <Skeleton className=" gap-2 h-4 w-10" ></Skeleton>
                        <Skeleton className=" gap-2 h-4 w-10" ></Skeleton>
                    </div>
                    <Skeleton className={`w-20 h-10 mt-10 self-end`} ></Skeleton>
                </div>
            </div>
        )}
    </div>
}