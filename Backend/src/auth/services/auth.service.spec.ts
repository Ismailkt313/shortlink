import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException, ConflictException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../../users/services/users.service';
import { HashService } from './hash.service';
import { TokenService } from './token.service';

describe('AuthService', () => {
  let authService: AuthService;
  let usersService: jest.Mocked<Partial<UsersService>>;
  let hashService: jest.Mocked<Partial<HashService>>;
  let tokenService: jest.Mocked<Partial<TokenService>>;

  beforeEach(async () => {
    usersService = {
      findByEmail: jest.fn(),
      createUser: jest.fn(),
    };
    hashService = {
      hashPassword: jest.fn(),
      comparePassword: jest.fn(),
    };
    tokenService = {
      generateAccessToken: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        { provide: HashService, useValue: hashService },
        { provide: TokenService, useValue: tokenService },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  it('should register a new user successfully', async () => {
    const dto = { name: 'Alice', email: 'alice@example.com', password: 'password123' };

    (usersService.findByEmail as jest.Mock).mockResolvedValue(null);
    (hashService.hashPassword as jest.Mock).mockResolvedValue('hashed_secret');
    (usersService.createUser as jest.Mock).mockResolvedValue({
      _id: 'user_123',
      name: dto.name,
      email: dto.email,
      password: 'hashed_secret',
    });
    (tokenService.generateAccessToken as jest.Mock).mockResolvedValue({
      accessToken: 'jwt_mock_token',
    });

    const result = await authService.register(dto);

    expect(result.tokens.accessToken).toBe('jwt_mock_token');
    expect(result.user.email).toBe(dto.email);
    expect((result.user as any).password).toBeUndefined();
  });

  it('should throw ConflictException if registering existing email', async () => {
    const dto = { name: 'Alice', email: 'alice@example.com', password: 'password123' };

    (usersService.findByEmail as jest.Mock).mockResolvedValue({
      _id: '1',
      name: 'Alice',
      email: dto.email,
      password: 'old',
    });

    await expect(authService.register(dto)).rejects.toThrow(ConflictException);
  });

  it('should login and return token for valid credentials', async () => {
    const loginDto = { email: 'alice@example.com', password: 'password123' };

    (usersService.findByEmail as jest.Mock).mockResolvedValue({
      _id: 'user_123',
      name: 'Alice',
      email: loginDto.email,
      password: 'hashed_secret',
    });
    (hashService.comparePassword as jest.Mock).mockResolvedValue(true);
    (tokenService.generateAccessToken as jest.Mock).mockResolvedValue({
      accessToken: 'login_token',
    });

    const result = await authService.login(loginDto);

    expect(result.tokens.accessToken).toBe('login_token');
  });

  it('should throw UnauthorizedException for invalid password during login', async () => {
    const loginDto = { email: 'alice@example.com', password: 'wrongpassword' };

    (usersService.findByEmail as jest.Mock).mockResolvedValue({
      _id: 'user_123',
      name: 'Alice',
      email: loginDto.email,
      password: 'hashed_secret',
    });
    (hashService.comparePassword as jest.Mock).mockResolvedValue(false);

    await expect(authService.login(loginDto)).rejects.toThrow(UnauthorizedException);
  });
});
