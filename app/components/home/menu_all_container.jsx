import Foodcard from "./foodcard";

export default function Menuallcontainer({ category, food, addorder }) {
    return <div className="gap-4 flex flex-col" >
        <h1 className="text-lg capitalize font-medium" > {category == "makanan" ? "food" : category} </h1>
        {food.filter(e => e.jenis == category).slice(0, 3).map(
            e => <Foodcard addorder={addorder} nama={e.name} id={e.id} image={e.gambar ? e.gambar.trimEnd() : null} harga={e.harga} desc={e.description} key={e.id} />
        )}
    </div>
}