export class CreateBarDto {
    name: string;
    slug: string;
}

export class UpdateBarSettingsDto {
    engineInterval?: number;
    maxPriceChange?: number;
    circuitBreakerEnabled?: boolean;
    maxSpikePercent?: number;
}
