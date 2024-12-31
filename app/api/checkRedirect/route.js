import User from "@/model/user";
import { connectToDB } from "@/utils/db";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req, res) {
  try {
    let { email, username, password } = await req.json();
    email = email.toLowerCase();

    const hashedPassword = await bcrypt.hash(password, 10);

    const prisma = new PrismaClient();

    const user = await prisma.users.create({
      data: {
        email,
        username,
        password: hashedPassword,
      }
    });

    if (res) {
      return NextResponse.json({ data: res }, { status: 201 });
    } else {
      return NextResponse.json({ message: `Error: ${res}` }, { status: 400 });
    }
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: `Error: ${err}` }, { status: 400 });
  }
}
