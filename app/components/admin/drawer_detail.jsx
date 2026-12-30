import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "../ui/drawer";
import Fooddetailmodal from "./food_detail_modal";

export default function Drawerdetail({ table, foodarray, topping, open, setOpen, id }) {
    const getToppings = (orderId) => {
        return topping.filter(t => t.order_id === orderId)
    }
    // console.log(foodarray.map(e => e))
    return <Drawer>
        <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
            <DrawerContent>
                <DrawerHeader className={`capitalize border-b pb-2 border-border mb-3`} >
                    <DrawerTitle className={`text-lg text-orange-500 font-semibold`} > Table {table}</DrawerTitle>
                    <DrawerDescription className={`text-sm -mt-2 `} >Ordered food</DrawerDescription>
                </DrawerHeader>
                <DrawerFooter >
                    {foodarray.map(e =>
                        <Fooddetailmodal image={e.devafood.gambar} topping={getToppings(e.id)} key={e.id} name={e.devafood.name} price={e.devafood.harga} quantity={e.quantity} />
                    )}
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    </Drawer>
}