export interface Draw {
    id: number;
    documentId: string;
    title: string;
    publishedAt: Date;
    slug: string;
    description: Array<any>;
    number_price: number;
    total_numbers: number;
    draw_date_time: string | null;
    total_value_price: number;
    draw_status: string;
    category: Category | null;
    image: string;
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