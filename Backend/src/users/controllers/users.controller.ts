import { Controller, Get } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { JwtPayload } from '../../auth/interfaces/jwt-payload.interface';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  async getProfile(@CurrentUser() user: JwtPayload) {
    const userProfile = await this.usersService.findById(user.sub);
    const { password, ...result } = userProfile;
    return result;
  }
}
