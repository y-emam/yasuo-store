import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    let { email, name, password } = await req.json();
    email = email.toLowerCase();

    const hashedPassword = await bcrypt.hash(password, 10);

    const prisma = new PrismaClient();

    const user = await prisma.customers.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });

    if (user) {
      return NextResponse.json({ data: user }, { status: 201 });
    } else {
      return NextResponse.json({ message: `Error: ${user}` }, { status: 400 });
    }
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: `Error: ${err}` }, { status: 400 });
  }
}
