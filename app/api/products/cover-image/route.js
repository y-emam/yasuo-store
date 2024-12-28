import { NextResponse } from "next/server";
import path from "path";
import { writeFile } from "fs/promises";
import { PrismaClient } from "@prisma/client";

export async function POST(req) {
    try {
        // Parse form data
        const formData = await req.formData();

        const file = formData.get("cover-image");
        const product_id = formData.get("product_id");

        if (!file) {
            return NextResponse.json({ error: "No files received." }, { status: 400 });
        }

        // Save image to public folder
        const buffer = Buffer.from(await file.arrayBuffer());
        let filename = file.name.replaceAll(" ", "_").split(".");
        filename[0] = product_id;
        filename = filename.join(".");

        await writeFile(
            path.join(process.cwd(), "public/assets/newProducts/" + filename),
            buffer
        );

        // Save image path to database
        const prisma = new PrismaClient();

        const product = await prisma.products.update({
            where: {
                id: product_id,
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

export async function PUT(req) {
    try {
        // Parse form data
        const formData = await req.formData();

        const file = formData.get("cover-image");
        const product_id = formData.get("product_id");

        if (!file) {
            return NextResponse.json({ error: "No files received." }, { status: 400 });
        }

        // Save image to public folder
        const buffer = Buffer.from(await file.arrayBuffer());
        let filename = file.name.replaceAll(" ", "_").split(".");
        filename[0] = product_id;
        filename = filename.join(".");

        await writeFile(
            path.join(process.cwd(), "public/assets/newProducts/" + filename),
            buffer
        );

        const prisma = new PrismaClient();
        const product = await prisma.products.update({
            where: {
                id: product_id,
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

export async function DELETE(req) {
    try {
        const { product_id } = await req.json();
        const files = await fs.readdir("public/assets/newProducts");

        const imagesToDelete = files.filter(file => {
            return file.startsWith(product_id);
        });

        // Delete each of the filtered files
        imagesToDelete.forEach(file => {
            const filePath = path.join(folderPath, file);
            fs.unlink(filePath, (err) => {
                if (err) {
                    console.error(`Error deleting file ${file}:`, err);
                } else {
                    console.log(`File ${file} deleted successfully`);
                }
            });
        });

        return NextResponse.json({ Message: "Success", data: product }, { status: 200 });
    } catch (error) {
        console.log("Error occured ", error);
        return NextResponse.json({ Message: "Failed" }, { status: 500 });
    }
}