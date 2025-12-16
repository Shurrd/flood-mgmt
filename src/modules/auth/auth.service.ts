import { Injectable, NotFoundException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });

    if (!user) throw new NotFoundException('Invalid credentials');

    const isValid = await bcrypt.compare(dto.password, user.password);

    if (!isValid) throw new NotFoundException('Invalid credentials');

    const token = await this.generateJwtToken(user.id.toString());

    return {
      accessToken: token,
    };
  }

  async generateJwtToken(userId: string) {
    const accessToken = this.jwtService.sign(
      { userId },
      {
        secret: this.configService.get('JWT_SECRET_KEY'),
        expiresIn: this.configService.get('JWT_EXPIRATION_TIME'),
      },
    );

    return accessToken;
  }

  async validateJwtUser(id: number) {
    const user = this.prisma.user.findUnique({ where: { id } });

    if (!user) throw new NotFoundException('User Not Found');

    return user;
  }
}
