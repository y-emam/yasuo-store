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
        const product = await prisma.cart.create({
            data: {
                productId,
                customerId,
                quantity,
            },
        });

        return NextResponse.json({ data: product }, { status: 201 });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const { productId, customerId, quantity } = await req.json();

        // Validate input
        if (!productId || !customerId || quantity == null) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        if (quantity <= 0) {
            return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 });
        }

        // Update product
        const prisma = new PrismaClient();
        const product = await prisma.cart.update({
            where: {
                customerId_productId: {
                    productId,
                    customerId,
                },
            },
            data: {
                quantity
            },
        });

        return NextResponse.json({ data: product });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}

export async function DELETE(req) {
    try {
        const prisma = new PrismaClient();

        const { productId, customerId } = await req.json();

        // Delete product
        const product = await prisma.cart.delete({
            where: {
                productId,
                customerId
            },
        });

        return NextResponse.json({ data: product });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}