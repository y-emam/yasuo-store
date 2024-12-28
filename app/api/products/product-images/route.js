import { NextResponse } from "next/server";
import path from "path";
import { writeFile } from "fs/promises";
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
            path.join(process.cwd(), "public/assets/newProducts/" + filename),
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

        // delete old image from public folder
        // delete old image path from database

        // save new image to public folder
        // save new image path to database


        return NextResponse.json({ data: products });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}

export async function DELETE(req, res) {
    try {
        const { product_id } = await req.json();

        // delete image from public folder
        const files = await fs.readdir("public/assets/newProducts");

        // Filter the files to only include images
        const images = files.filter(file => {
            const ext = path.extname(file).toLowerCase();
            return imageExtensions.includes(ext);
        });

        images.forEach(async file => {
            const filePath = path.join(folderPath, file);
            await fs.unlink(filePath);
        });

        // delete image path from database
        const prisma = new PrismaClient();

        const product = await prisma.images.delete({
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