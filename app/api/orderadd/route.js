import supabase from "@/app/supabase/supabase";
import { NextResponse } from "next/server";

export async function POST(request) {
  const formdata = await request.formData();
  const topping = formdata.getAll("topping");
  const id = formdata.get("id");
  const table = formdata.get("table");
  const quantity = formdata.get("quantity");

  console.log(id);
  const { data, error } = await supabase
    .schema("devafood")
    .from("preview")
    .insert({
      table,
      devafood: id,
      quantity,
    })
    .select("*")
    .single();

  console.log(data);
  console.log(error);

  const insertData = topping.map((topping_id) => ({
    order_id: data.id,
    topping_id: Number(topping_id),
    food_id: id,
  }));

  const { data: toppingdata, error: toppingerror } = await supabase
    .schema("devafood")
    .from("topping_preview")
    .insert(insertData);
  return NextResponse.json({ body: formdata.get("topping") });
}
