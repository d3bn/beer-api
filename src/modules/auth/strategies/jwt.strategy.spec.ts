import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { UnauthorizedException } from '@nestjs/common';
import { JwtStrategy, JwtPayload } from './jwt.strategy';
import { UsersService } from '../../users/users.service';
import { User } from '../../../entities/user.entity';

describe('JwtStrategy', () => {
  let strategy: JwtStrategy;
  let usersService: UsersService;

  const mockUser = {
    id: 'user-uuid',
    email: 'test@example.com',
    isActive: true,
  } as User;

  const mockUsersService = {
    findById: jest.fn(),
  };

  const mockConfigService = {
    getOrThrow: jest.fn().mockReturnValue('secret'),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtStrategy,
        { provide: UsersService, useValue: mockUsersService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    strategy = module.get<JwtStrategy>(JwtStrategy);
    usersService = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(strategy).toBeDefined();
  });

  describe('validate', () => {
    const payload: JwtPayload = { sub: 'user-uuid', email: 'test@example.com', role: 'user' };

    it('should return user if validation successful', async () => {
      mockUsersService.findById.mockResolvedValue(mockUser);
      const result = await strategy.validate(payload);
      expect(result).toEqual(mockUser);
      expect(usersService.findById).toHaveBeenCalledWith('user-uuid');
    });

    it('should throw UnauthorizedException if user not found', async () => {
      mockUsersService.findById.mockResolvedValue(null);
      await expect(strategy.validate(payload)).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException if user is inactive', async () => {
      mockUsersService.findById.mockResolvedValue({ ...mockUser, isActive: false });
      await expect(strategy.validate(payload)).rejects.toThrow(UnauthorizedException);
    });
  });
});
