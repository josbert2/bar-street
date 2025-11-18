import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto, LoginDto, AuthResponseDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    async register(dto: RegisterDto): Promise<AuthResponseDto> {
        // Hash password
        const hashedPassword = await bcrypt.hash(dto.password, 10);

        // Create bar
        const bar = await this.prisma.bar.create({
            data: {
                name: dto.barName,
                slug: dto.barSlug,
                settings: {
                    create: {}, // Create default settings
                },
            },
        });

        // Create owner user
        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                password: hashedPassword,
                role: 'OWNER',
                barId: bar.id,
            },
        });

        // Generate JWT
        const payload = { sub: user.id, email: user.email, role: user.role, barId: user.barId };
        const access_token = await this.jwtService.signAsync(payload);

        return {
            access_token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                barId: user.barId,
            },
        };
    }

    async login(dto: LoginDto): Promise<AuthResponseDto> {
        // Find user
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(dto.password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Generate JWT
        const payload = { sub: user.id, email: user.email, role: user.role, barId: user.barId };
        const access_token = await this.jwtService.signAsync(payload);

        return {
            access_token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                barId: user.barId,
            },
        };
    }

    async validateUser(userId: string) {
        return this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                role: true,
                barId: true,
            },
        });
    }
}
