import convertToMoney from "@/app/function/convert";

export default function Totalprice({ price }) {
    return (
        <div className="flex flex-col gap-1 self-center w-[87%] my-2 h-max py-2 bg-stone-200 rounded-xl " >
            <div className="w-full flex  justify-between px-2 items-center font-light text-sm text-gray-700" >
                <h3> Subtotal </h3>
                <span> {convertToMoney(price)} </span>
            </div>
            <div className="w-full  flex justify-between px-2 items-center font-light text-sm text-gray-700" >
                <h3> Service Fee </h3>
                <span> 1.99 </span>
            </div>
            <div className="w-full flex  justify-between px-2 items-center font-semibold text-sm " >
                <h3> Total </h3>
                <span className="text-orange-500" > {convertToMoney( price + 2)} </span>
            </div>
        </div>
    )
}