export declare class CreateDrinkDto {
    name: string;
    category: string;
    image?: string;
    basePrice: number;
    minPrice: number;
    maxPrice: number;
    volatility?: number;
    elasticity?: number;
    decayRate?: number;
}
export declare class UpdateDrinkDto {
    name?: string;
    category?: string;
    image?: string;
    basePrice?: number;
    minPrice?: number;
    maxPrice?: number;
    volatility?: number;
    elasticity?: number;
    decayRate?: number;
    active?: boolean;
}
