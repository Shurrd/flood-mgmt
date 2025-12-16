import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';
import createUserDto from './dto/createUser.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async createUser(@Body() dto: createUserDto) {
    return await this.userService.create(dto);
  }
}
