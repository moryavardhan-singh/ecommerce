import { NextResponse } from "next/server";
import { getProductById, updateProduct, deleteProduct } from "@/lib/mongodb";

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  const { id } = await params;
  const product = await getProductById(id);
  
  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  return NextResponse.json(product);
}

export async function PUT(request, { params }) {
  const { id } = await params;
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

  const updatedProduct = await updateProduct(id, { name, description, price, imageUrl });
  
  if (!updatedProduct) {
    return NextResponse.json({ error: "Product not found or update failed." }, { status: 404 });
  }

  return NextResponse.json({ success: true, product: updatedProduct });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  
  const success = await deleteProduct(id);
  
  if (!success) {
    return NextResponse.json({ error: "Product not found or delete failed." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

