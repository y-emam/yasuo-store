import { NextResponse } from "next/server";
import path from "path";
import { writeFile } from "fs/promises";
import fs from "fs";
import { PrismaClient } from "@prisma/client";

export async function POST(req) {
    try {
        // Parse form data
        const formData = await req.formData();

        const file = formData.get("coverImage");
        const productId = formData.get("productId");

        // Save image to public folder
        const product = await addImage(file, productId);

        return NextResponse.json({ Message: "Success", data: product }, { status: 201 });
    } catch (error) {
        console.log("Error occured ", error);
        return NextResponse.json({ Message: "Failed" }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        // Delete old cover image from the public folder and database
        const form = await req.formData();
        const productId = form.get("productId");
        await deleteImage(productId);

        // Save new cover image to the public folder and database
        const file = form.get("coverImage");
        const product = await addImage(file, productId);

        return NextResponse.json({ Message: "Success", data: product }, { status: 201 });
    } catch (error) {
        console.log("Error occured ", error);
        return NextResponse.json({ Message: "Failed" }, { status: 500 });
    }
}

export async function DELETE(req) {
    try {
        const { productId } = await req.json();

        // Delete cover image from the public folder and database
        const product = await deleteImage(productId);

        return NextResponse.json({ Message: "Success", product }, { status: 200 });
    } catch (error) {
        console.log("Error occured ", error);
        return NextResponse.json({ Message: "Failed" }, { status: 500 });
    }
}

const deleteImage = async (productId) => {
    try {
        // Delete all images in the public folder
        const folderPath = path.join(process.cwd(), "public/assets/products/");
        const files = await fs.promises.readdir(folderPath);

        const imagesToDelete = files.filter(file => file.split('.')[0] === productId);

        // Delete each of the filtered files
        imagesToDelete.forEach(async (file) => {
            const filePath = path.join(folderPath, file);

            await fs.promises.unlink(filePath, (err) => {
                if (err) {
                    console.error(`Error deleting file ${file}:`, err);
                } else {
                    console.log(`File ${file} deleted successfully`);
                }
            });
        });

        // delete images in database
        const prisma = new PrismaClient();
        const product = await prisma.products.update({
            where: {
                id: productId,
            },
            data: {
                cover_image: null,
            },
        });

        return product;
    } catch (error) {
        console.log("Error occured ", error);
        return NextResponse.json({ Message: "Failed" }, { status: 500 });
    }
}

const addImage = async (file, productId) => {
    try {

        if (!file) {
            return NextResponse.json({ error: "No files received." }, { status: 400 });
        }

        // Save image to public folder
        const buffer = Buffer.from(await file.arrayBuffer());

        // Replace spaces with underscores and add productId to the filename
        let filename = file.name.replaceAll(" ", "_").split(".");
        filename[0] = productId;
        filename = filename.join(".");

        await writeFile(
            path.join(process.cwd(), "public/assets/products/" + filename),
            buffer
        );

        // Save image path to database
        const prisma = new PrismaClient();

        const product = await prisma.products.update({
            where: {
                id: productId,
            },
            data: {
                cover_image: filename,
            },
        });
        return NextResponse.json({ Message: "Success", data: product }, { status: 201 });
    } catch (error) {
        console.log("Error occured ", error);
        return NextResponse.json({ Message: "Failed" }, { status: 500 });
    }
}