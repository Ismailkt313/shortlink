import { Test, TestingModule } from '@nestjs/testing';
import { HashService } from './hash.service';

describe('HashService', () => {
  let hashService: HashService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HashService],
    }).compile();

    hashService = module.get<HashService>(HashService);
  });

  it('should be defined', () => {
    expect(hashService).toBeDefined();
  });

  it('should hash a password and compare successfully', async () => {
    const rawPassword = 'secretPassword123';
    const hashed = await hashService.hashPassword(rawPassword);

    expect(hashed).not.toEqual(rawPassword);
    const isMatch = await hashService.comparePassword(rawPassword, hashed);
    expect(isMatch).toBe(true);
  });

  it('should return false for incorrect password compare', async () => {
    const rawPassword = 'secretPassword123';
    const hashed = await hashService.hashPassword(rawPassword);

    const isMatch = await hashService.comparePassword('wrongPassword', hashed);
    expect(isMatch).toBe(false);
  });
});
