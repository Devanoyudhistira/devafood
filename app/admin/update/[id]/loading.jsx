import { Spinner } from "@/app/components/ui/spinner";

export default function Loading(){
    return <div className="h-full w-full flex flex-col gap-3 items-center justify-center " >
        <Spinner className={`size-15`} />
        <h1> Load the updated item </h1>
    </div>
}