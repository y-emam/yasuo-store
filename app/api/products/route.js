import Product from "@/model/product";
import { connectToDB } from "@/utils/db";
import { NextResponse } from "next/server";
import { PrismaClient } from '@prisma/client';



export async function GET() {
  try {
    //TODO: change this to postgresql
    await connectToDB();

    const products = await Product.find();

    return NextResponse.json({ data: products });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const prisma = new PrismaClient();

    const { name, description, price, quantity } = await req.json();

    // Validate input
    if (!name || !description || price == null || quantity == null) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    if (price <= 0) {
      return NextResponse.json({ error: 'Invalid price' }, { status: 400 });
    }

    if (quantity <= 0) {
      return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 });
    }

    // Create new product
    const product = await prisma.products.create({
      data: {
        name,
        description,
        price,
        quantity,
      },
    });

    return NextResponse.json({ data: product }, { status: 201 });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
  }
}

export async function PUT(req, res) {

}

export async function DELETE(req, res) {

}



