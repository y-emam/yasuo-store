import { NextResponse } from "next/server";
import { PrismaClient } from '@prisma/client';


export async function GET() {
    try {
        return true
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: `Error: ${err}` }, { status: 500 });
    }
}