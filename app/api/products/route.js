import Product from "@/model/product";
import { connectToDB } from "@/utils/db";
import { NextResponse } from "next/server";
import { PrismaClient } from '@prisma/client';



export async function GET() {
  try {
    const prisma = new PrismaClient();

    const products = await prisma.products.findMany();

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
  try {
    const { product_id, name, description, price, quantity } = await req.json();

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

    const prisma = new PrismaClient();

    // Update product
    const product = await prisma.products.update({
      where: {
        id: product_id,
      },
      data: {
        name,
        description,
        price,
        quantity,
      },
    });
    return NextResponse.json({ data: product });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
  }
}

export async function DELETE(req, res) {
  try {
    const prisma = new PrismaClient();

    const { product_id } = await req.json();

    // Delete product
    const product = await prisma.products.delete({
      where: {
        id: product_id,
      },
    });

    return NextResponse.json({ data: product });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
  }
}



