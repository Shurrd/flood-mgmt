import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import createUserDto from './dto/createUser.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.user.findMany();
  }

  async findById(id: number) {
    return await this.prisma.user.findUnique({ where: { id } });
  }

  async create(dto: createUserDto) {
    const user = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });

    if (user) throw new BadRequestException('Username already exists');

    const hashPassword = await bcrypt.hash(dto.password, 10);

    await this.prisma.user.create({
      data: {
        ...dto,
        password: hashPassword,
      },
    });

    return {
      message: 'User created successfully',
    };
  }
}
