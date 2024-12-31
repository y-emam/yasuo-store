import { NextResponse } from "next/server";
import { PrismaClient } from '@prisma/client';

export async function POST(req) {
    try {
        const prisma = new PrismaClient();

        const { productId, customerId, quantity } = await req.json();

        // Validate input
        if (!productId || !customerId || quantity == null) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        if (quantity <= 0) {
            return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 });
        }

        // Create new product
        // const product = await prisma.products.create({
        //     data: {
        //         description,
        //         price,
        //         quantity,
        //     },
        // });

        return NextResponse.json({ data: product }, { status: 201 });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const { productId, name, description, price, quantity } = await req.json();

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
        // const product = await prisma.products.update({
        //     where: {
        //         id: productId,
        //     },
        //     data: {
        //         name,
        //         description,
        //         price,
        //         quantity,
        //     },
        // });

        return NextResponse.json({ data: product });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}

export async function DELETE(req, res) {
    try {
        const prisma = new PrismaClient();

        const { productId, customerId } = await req.json();

        // Delete product
        const product = await prisma.cart.delete({
            where: {
                productId: productId,
            },
        });

        return NextResponse.json({ data: product });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}