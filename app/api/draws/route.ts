import { getDraws } from "@/lib/draws";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const populateParams = searchParams.toString();

        const draws = await getDraws(populateParams);

        return NextResponse.json(draws);
    } catch (error) {
        console.error('Error fetching draws:', error);
        return NextResponse.json({ error: 'Failed to fetch draws' }, { status: 500 });
    }
}