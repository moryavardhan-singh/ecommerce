import { NextResponse } from "next/server";
import { addProduct, getProducts } from "@/lib/mongodb";

export const dynamic = 'force-dynamic';

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products);
}

export async function POST(request) {
  const body = await request.json();
  const name = String(body.name || "").trim();
  const description = String(body.description || "").trim();
  const price = Number(body.price);
  const imageUrl = String(body.imageUrl || "").trim();

  if (!name || Number.isNaN(price) || price <= 0) {
    return NextResponse.json(
      { error: "Product name and a valid price are required." },
      { status: 400 }
    );
  }

  const newProduct = await addProduct({ name, description, price, imageUrl });
  return NextResponse.json({ success: true, product: newProduct });
}
