import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserService } from '../user/user.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Module({
  providers: [
    AuthService,
    UserService,
    PrismaService,
    JwtService,
    ConfigService,
  ],
  controllers: [AuthController],
})
export class AuthModule {}
