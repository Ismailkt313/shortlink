import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { UsersService } from '../../users/services/users.service';
import { HashService } from './hash.service';
import { TokenService } from './token.service';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import { AuthTokens } from '../interfaces/jwt-payload.interface';
import { IUserEntity } from '../../users/interfaces/users-repository.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly hashService: HashService,
    private readonly tokenService: TokenService,
  ) {}

  async register(
    registerDto: RegisterDto,
  ): Promise<{ user: Omit<IUserEntity, 'password'>; tokens: AuthTokens }> {
    const existingUser = await this.usersService.findByEmail(
      registerDto.email,
    );
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const hashedPassword = await this.hashService.hashPassword(
      registerDto.password,
    );

    const newUser = await this.usersService.createUser({
      name: registerDto.name,
      email: registerDto.email,
      password: hashedPassword,
    });

    const tokens = await this.tokenService.generateAccessToken({
      sub: newUser._id ? newUser._id.toString() : '',
      email: newUser.email,
    });

    const { password, ...userWithoutPassword } = newUser;
    return {
      user: userWithoutPassword,
      tokens,
    };
  }

  async login(
    loginDto: LoginDto,
  ): Promise<{ user: Omit<IUserEntity, 'password'>; tokens: AuthTokens }> {
    const user = await this.validateCredentials(
      loginDto.email,
      loginDto.password,
    );

    const tokens = await this.tokenService.generateAccessToken({
      sub: user._id ? user._id.toString() : '',
      email: user.email,
    });

    const { password, ...userWithoutPassword } = user;
    return {
      user: userWithoutPassword,
      tokens,
    };
  }

  async validateCredentials(
    email: string,
    pass: string,
  ): Promise<IUserEntity> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isMatch = await this.hashService.comparePassword(
      pass,
      user.password,
    );
    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return user;
  }
}
