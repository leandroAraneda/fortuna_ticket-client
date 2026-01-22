const { STRAPI_HOST, STRAPI_TOKEN } = process.env;

export async function fetchStrapi(url: string) {
    // Agrega un timestamp a la URL para evitar caché
    const urlWithTimestamp = `${url}&t=${Date.now()}`;

    if (!STRAPI_HOST) {
        throw new Error('STRAPI_HOST no está definido. Revisa tu archivo de variables de entorno (.env.local)');
    }

    if (!STRAPI_TOKEN) {
        throw new Error('STRAPI_TOKEN no está definido. Revisa tu archivo de variables de entorno (.env.local)');
    }

    const res = await fetch(`${STRAPI_HOST}/api/${urlWithTimestamp}`, {
        headers: {
            Authorization: `Bearer ${STRAPI_TOKEN}`,
        },
    });

    return await res.json();
}