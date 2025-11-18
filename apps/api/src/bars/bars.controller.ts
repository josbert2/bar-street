import { Controller, Get, Patch, Body, UseGuards, Request, Param } from '@nestjs/common';
import { BarsService } from './bars.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateBarSettingsDto } from './dto/bar.dto';

@Controller('bars')
@UseGuards(JwtAuthGuard)
export class BarsController {
    constructor(private barsService: BarsService) { }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.barsService.findOne(id);
    }

    @Patch(':id/settings')
    async updateSettings(@Param('id') id: string, @Body() dto: UpdateBarSettingsDto) {
        return this.barsService.updateSettings(id, dto);
    }
}
