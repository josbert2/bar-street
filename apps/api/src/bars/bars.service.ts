import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBarDto, UpdateBarSettingsDto } from './dto/bar.dto';

@Injectable()
export class BarsService {
    constructor(private prisma: PrismaService) { }

    async findOne(barId: string) {
        return this.prisma.bar.findUnique({
            where: { id: barId },
            include: {
                settings: true,
            },
        });
    }

    async updateSettings(barId: string, dto: UpdateBarSettingsDto) {
        return this.prisma.barSettings.update({
            where: { barId },
            data: dto,
        });
    }
}
