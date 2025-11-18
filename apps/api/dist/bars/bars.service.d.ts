import { PrismaService } from '../prisma/prisma.service';
import { UpdateBarSettingsDto } from './dto/bar.dto';
export declare class BarsService {
    private prisma;
    constructor(prisma: PrismaService);
    findOne(barId: string): Promise<{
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
    updateSettings(barId: string, dto: UpdateBarSettingsDto): Promise<import("@prisma/client/runtime/library").GetResult<{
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
