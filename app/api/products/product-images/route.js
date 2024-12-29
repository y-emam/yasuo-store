import { NextResponse } from "next/server";
import path from "path";
import { writeFile } from "fs/promises";
import fs from "fs";
import { PrismaClient } from "@prisma/client";

export async function POST(req) {
    try {
        // Parse form data
        const formData = await req.formData();

        const file = formData.get("product-image");
        const product_id = formData.get("product_id");
        const ind = formData.get("ind");

        if (!file) {
            return NextResponse.json({ error: "No files received." }, { status: 400 });
        }

        // Save image to public folder
        const buffer = Buffer.from(await file.arrayBuffer());
        let filename = file.name.replaceAll(" ", "_").split(".");
        filename[0] = `${product_id}_${ind}`;
        filename = filename.join(".");

        await writeFile(
            path.join(process.cwd(), "public/assets/products/" + filename),
            buffer
        );

        // Save image path to database
        const prisma = new PrismaClient();

        const product = await prisma.images.create({
            data: {
                product_id: product_id,
                image_url: filename,
            },
        });
        return NextResponse.json({ Message: "Success", data: product }, { status: 201 });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}

export async function PUT(req, res) {
    try {

        // delete old image from public folder and database
        await DELETE(req, res);

        // save new image to public folder and database
        await POST(req, res);

        return NextResponse.json({ message: "Success" }, { status: 200 });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}

export async function DELETE(req, res) {
    try {
        const { product_id } = await req.json();

        // delete image from public folder
        const folderPath = path.join(process.cwd(), "public/assets/products/");
        const files = await fs.promises.readdir(folderPath);
        const imagesToDelete = files.filter(file => file.startsWith(product_id));

        imagesToDelete.forEach(async file => {
            const filePath = path.join(folderPath, file);
            await fs.promises.unlink(filePath);
        });

        // delete image path from database
        const prisma = new PrismaClient();

        const product = await prisma.images.deleteMany({
            where: {
                product_id: product_id,
            },
        });

        return NextResponse.json({ data: product });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}