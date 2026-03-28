export interface Product {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    price: number;
    stock: number;
    userId: string;
    ownerLabel?: string;
}