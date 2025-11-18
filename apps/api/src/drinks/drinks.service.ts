import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDrinkDto, UpdateDrinkDto } from './dto/drink.dto';

@Injectable()
export class DrinksService {
    constructor(private prisma: PrismaService) { }

    async findAll(barId: string, activeOnly = true) {
        return this.prisma.drink.findMany({
            where: {
                barId,
                ...(activeOnly && { active: true }),
            },
            orderBy: {
                name: 'asc',
            },
        });
    }

    async findOne(id: string) {
        return this.prisma.drink.findUnique({
            where: { id },
        });
    }

    async create(barId: string, dto: CreateDrinkDto) {
        const drink = await this.prisma.drink.create({
            data: {
                ...dto,
                barId,
                currentPrice: dto.basePrice, // Initialize current price to base price
            },
        });

        // Create initial price history
        await this.prisma.priceHistory.create({
            data: {
                drinkId: drink.id,
                price: drink.basePrice,
                reason: 'created',
            },
        });

        return drink;
    }

    async update(id: string, dto: UpdateDrinkDto) {
        return this.prisma.drink.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: string) {
        // Soft delete
        return this.prisma.drink.update({
            where: { id },
            data: { active: false },
        });
    }
}
