export default function Totalprice({ }) {
    return (
        <div className="flex flex-col gap-1 self-center w-[87%] my-2 h-max py-2 bg-stone-200 rounded-xl " >
            <div className="w-full flex  justify-between px-2 items-center font-light text-sm text-gray-700" >
                <h3> Subtotal </h3>
                <span> 12.99 </span>
            </div>
            <div className="w-full  flex justify-between px-2 items-center font-light text-sm text-gray-700" >
                <h3> Service Fee </h3>
                <span> 1.99 </span>
            </div>
            <div className="w-full flex  justify-between px-2 items-center font-semibold text-sm " >
                <h3> Total </h3>
                <span className="text-orange-500" > 14.18 </span>
            </div>
        </div>
    )
}