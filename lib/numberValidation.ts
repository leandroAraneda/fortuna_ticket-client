export async function validateNumbers(draw: number, quantityNumbers: number, sessionId: string) {
    const res = await fetch('/api/numbers', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            drawId: draw,
            quantity: quantityNumbers,
            sessionId: sessionId,
        }),
    });

    if (!res.ok) {
        throw new Error('Failed to validate numbers');
    }

    const data = await res.json();
    return data;
}

export async function cancelReservation(drawId: number, sessionId: string) {
    const res = await fetch('/api/numbers', {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            drawId,
            sessionId,
        }),
    });

    if (!res.ok) {
        throw new Error('Failed to cancel reservation');
    }

    const data = await res.json();
    return data;
}