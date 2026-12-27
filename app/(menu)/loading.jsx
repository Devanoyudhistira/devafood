import { Skeleton } from "../components/ui/skeleton";
import { Spinner } from "../components/ui/spinner";


export default function Loading() {
    const arr = Array(5).fill("1");
    return (
        <div className="w-screen h-screen mt-10 flex gap-3 px-5 flex-col items-center justify-center" >
            {arr.map((e, i) =>
                <div key={i} className={`w-full rounded-xl py-2 px-2 h-40 mt-20 bg-gray-200 gap-4 flex items-center`} >
                    <Skeleton className={`size-25`} > </Skeleton>
                    <div className="self-start" >
                        <Skeleton className={`h-4 w-40`} > </Skeleton>
                        <div className="flex flex-row mt-3 gap-2 items-center flex-nowrap" >
                            <Skeleton className=" gap-2 h-4 w-10" ></Skeleton>
                            <Skeleton className=" gap-2 h-4 w-10" ></Skeleton>
                            <Skeleton className=" gap-2 h-4 w-10" ></Skeleton>
                            <Skeleton className=" gap-2 h-4 w-10" ></Skeleton>
                        </div>
                    </div>
                </div>
            )}
            
        </div>
    );
}