import { BarsService } from './bars.service';
import { UpdateBarSettingsDto } from './dto/bar.dto';
export declare class BarsController {
    private barsService;
    constructor(barsService: BarsService);
    findOne(id: string): Promise<{
        settings: import("@prisma/client/runtime/library").GetResult<{
            id: string;
            barId: string;
            engineInterval: number;
            maxPriceChange: number;
            circuitBreakerEnabled: boolean;
            maxSpikePercent: number;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
    } & import("@prisma/client/runtime/library").GetResult<{
        id: string;
        name: string;
        slug: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    updateSettings(id: string, dto: UpdateBarSettingsDto): Promise<import("@prisma/client/runtime/library").GetResult<{
        id: string;
        barId: string;
        engineInterval: number;
        maxPriceChange: number;
        circuitBreakerEnabled: boolean;
        maxSpikePercent: number;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
}
