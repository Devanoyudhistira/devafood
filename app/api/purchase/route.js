"use server";

import { NextResponse } from "next/server";
import Midtrans from "midtrans-client";
import supabase from "@/app/supabase/supabase";
import { cookies } from "next/headers";

export async function POST(Request) {
  const cookie = await cookies();
  const snap = new Midtrans.Snap({
    isProduction: false,
    serverKey: process.env.NEXT_MIDTRANS_SERVER,
    clientKey: process.env.NEXT_MIDTRANS_CLIENT,
  });
  const {
    produk,
    harga,    
    id,
    namapembeli,
    foodobject
  } = await Request.json();  
  console.log(foodobject)
  let parameter = {
    transaction_details: {
      order_id: Math.ceil(Math.floor(Math.random() * 1000).toString() + id),
      gross_amount: harga,
    },
    item_details: {
      name: produk,
      id: Math.ceil(Math.floor(Math.random() * 1000).toString() + id + namapembeli + Math.random() * 580),
      price: harga,
      quantity: 1,
    }, 
  };

  const {data} = await supabase.schema("devafood").from("recipient").insert({
    meja:namapembeli,
    grossprice:harga,
    status:"waiting",
    pesanan:foodobject
  }) 

  const response = await snap.createTransaction(parameter);  
  return NextResponse.json(response.token);
}