// product type

interface ProductType {
    id: number;
    title: string;
    description: string;
    price: number;
    image: string;
    bgImage: string;
    bgImageD: string;
    alt: string;
    color: string;
    lightColor: string;
    strokeTextColor: string;
    isNew: boolean;
}

// blog type
interface BlogType {
    id: number;
    title: string;
    description: string;
    topic: string;
    date: string;
    image: string;
    bgImage: string;
    alt: string;
}                                                                   


export type{ ProductType, BlogType };