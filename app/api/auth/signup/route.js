import { NextResponse } from "next/server";
import { addUser, findUserByEmail } from "@/lib/mongodb";

export async function POST(request) {
  const body = await request.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "").trim();

  if (!name || !email || !password) {
    return NextResponse.json(
      { error: "Name, email, and password are required." },
      { status: 400 }
    );
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    return NextResponse.json(
      { error: "A user with that email already exists." },
      { status: 409 }
    );
  }

  const newUser = await addUser({ name, email, password });

  return NextResponse.json({ success: true, user: { id: newUser.id, name: newUser.name, email: newUser.email } });
}
