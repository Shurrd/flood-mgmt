import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import createUserDto from './dto/createUser.dto';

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
    return await this.prisma.user.create({ data: dto });
  }
}
