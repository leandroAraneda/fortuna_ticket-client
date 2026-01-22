import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const imageUrl = searchParams.get('url');

    if (!imageUrl) {
        return new NextResponse('URL parameter is required', { status: 400 });
    }

    try {
        // Fetch la imagen desde Strapi
        const response = await fetch(imageUrl);

        if (!response.ok) {
            throw new Error('Failed to fetch image');
        }

        const contentType = response.headers.get('content-type') || 'image/jpeg';
        const imageBuffer = await response.arrayBuffer();

        return new NextResponse(imageBuffer, {
            headers: {
                'Content-Type': contentType,
                'Cache-Control': 'public, max-age=86400', // Cache por 24 horas
            },
        });
    } catch (error) {
        console.error('Error proxying image:', error);
        return new NextResponse('Failed to load image', { status: 500 });
    }
}