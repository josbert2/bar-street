import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Body,
    Param,
    Query,
    UseGuards,
    Request,
} from '@nestjs/common';
import { DrinksService } from './drinks.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateDrinkDto, UpdateDrinkDto } from './dto/drink.dto';

@Controller('drinks')
@UseGuards(JwtAuthGuard)
export class DrinksController {
    constructor(private drinksService: DrinksService) { }

    @Get()
    async findAll(@Request() req, @Query('activeOnly') activeOnly?: string) {
        const barId = req.user.barId;
        return this.drinksService.findAll(barId, activeOnly !== 'false');
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.drinksService.findOne(id);
    }

    @Post()
    async create(@Request() req, @Body() dto: CreateDrinkDto) {
        const barId = req.user.barId;
        return this.drinksService.create(barId, dto);
    }

    @Patch(':id')
    async update(@Param('id') id: string, @Body() dto: UpdateDrinkDto) {
        return this.drinksService.update(id, dto);
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        return this.drinksService.remove(id);
    }
}
