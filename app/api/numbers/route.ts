import { NextResponse } from "next/server";

const { STRAPI_HOST, STRAPI_TOKEN } = process.env;

export async function POST(request: Request) {
    try {
        const { drawId, quantity, sessionId } = await request.json();

        if (!drawId || !quantity || !sessionId) {
            return NextResponse.json(
                { error: 'Missing required parameters' },
                { status: 400 }
            );
        }

        if (!STRAPI_HOST) {
            throw new Error('STRAPI_HOST no está definido');
        }

        if (!STRAPI_TOKEN) {
            throw new Error('STRAPI_TOKEN no está definido');
        }

        const url = `${STRAPI_HOST}/api/draws/check-availability/${drawId}/${quantity}/${sessionId}`;

        const res = await fetch(url, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${STRAPI_TOKEN}`,
                'Content-Type': 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error(`Strapi responded with status: ${res.status}`);
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error validating numbers:', error);
        return NextResponse.json(
            { error: 'Failed to validate numbers' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: Request) {
    try {
        const { drawId, sessionId } = await request.json();

        if (!drawId || !sessionId) {
            return NextResponse.json(
                { error: 'Missing required parameters' },
                { status: 400 }
            );
        }

        if (!STRAPI_HOST) {
            throw new Error('STRAPI_HOST no está definido');
        }

        if (!STRAPI_TOKEN) {
            throw new Error('STRAPI_TOKEN no está definido');
        }

        const url = `${STRAPI_HOST}/api/draws/cancel-reservation/${drawId}/${sessionId}`;

        const res = await fetch(url, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${STRAPI_TOKEN}`,
                'Content-Type': 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error(`Strapi responded with status: ${res.status}`);
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error canceling reservation:', error);
        return NextResponse.json(
            { error: 'Failed to cancel reservation' },
            { status: 500 }
        );
    }
}
