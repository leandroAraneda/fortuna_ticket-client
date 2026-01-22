export function formatCLP(value: number | string): string {
    const num = typeof value === 'string' ? parseInt(value, 10) : value;
    if (isNaN(num)) return '-';
    return num.toLocaleString('es-CL');
}