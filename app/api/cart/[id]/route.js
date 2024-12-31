import { NextResponse } from "next/server";
import { PrismaClient } from '@prisma/client';

export async function GET(req, res) {
    try {
        const customerId = res.params.customerId;

        const prisma = new PrismaClient();

        const products = await prisma.cart.findMany({
            where: {
                customerId: customerId,
            }
        });

        return NextResponse.json({ data: products });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}
