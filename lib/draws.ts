import { fetchStrapi } from "./strapi";

import { Draw } from "./interfaces/draws";

const { STRAPI_HOST } = process.env;

export async function getDraws(params?: string) {
    const queryString = params || "populate=category&populate=images";
    const res = await fetchStrapi(`draws?${queryString}`);

    const baseDraws = res.data.map((draw: Draw) => {
        const {
            id,
            title,
            publishedAt,
            slug,
            description,
            number_price,
            total_numbers,
            draw_date_time,
            total_value_price,
            draw_status,
            category,
            images: imageRaw
        } = draw;

        // Procesar el array completo de imágenes
        const images = imageRaw?.map((img: any) => {
            const url = img?.formats?.large?.url || img?.url;
            return url ? `${STRAPI_HOST}${url}` : null;
        }).filter(Boolean) || [];

        // Mantener la imagen principal para compatibilidad
        const image = images[0] || undefined;

        return {
            id,
            title,
            publishedAt,
            slug,
            description,
            number_price,
            total_numbers,
            draw_date_time,
            total_value_price,
            draw_status,
            category,
            image,
            images
        };
    });

    // Helper para obtener el total de números vendidos por sorteo desde Strapi (v4 usa meta.pagination.total)
    const getSoldCountForDraw = async (drawId: number): Promise<number> => {
        try {
            const countRes = await fetchStrapi(
                `draw-numbers?filters[draw][id][$eq]=${drawId}&pagination[pageSize]=1&pagination[withCount]=true`
            );
            const total = countRes?.meta?.pagination?.total ?? 0;
            return typeof total === 'number' ? total : 0;
        } catch (e) {
            console.error('Error fetching sold count for draw', drawId, e);
            return 0;
        }
    };

    const enrichedDraws = await Promise.all(
        baseDraws.map(async (d: any) => ({
            ...d,
            soldCount: await getSoldCountForDraw(d.id),
        }))
    );

    return enrichedDraws;
}