export interface Draw {
    id: number;
    documentId?: string;
    title: string;
    publishedAt: Date;
    slug: string;
    description: Array<any>;
    number_price: number;
    total_numbers: number;
    soldCount?: number; // cantidad de números vendidos para este sorteo
    draw_date_time: string | null;
    total_value_price: number;
    draw_status: string;
    category: Category | null;
    images: any[];
    image?: string; // URL de la imagen principal para compatibilidad
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    publishedAt: Date;
    active: boolean;
    display_order: number;
}

export interface Image {
    id: number;
    formats: Formats;
}

export interface Formats {
    large?: ImageProp;
    small?: ImageProp;
    medium?: ImageProp;
    thumbnail?: ImageProp;
}

export interface ImageProp {
    url: string;
}