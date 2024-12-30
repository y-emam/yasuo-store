import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

export async function GET(req, res) {
    try {
        // Parse form data
        const productId = res.params.id;

        // fetch images from database
        const prisma = new PrismaClient();

        const productImages = await prisma.images.findMany({
            where: {
                product_id: productId
            }
        });

        return NextResponse.json({ Message: "Success", data: productImages }, { status: 200 });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}