import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity';
import { JwtService } from '@nestjs/jwt';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService,
        { provide: getRepositoryToken(User), useValue: { findOneBy: jest.fn().mockResolvedValue(null), findOne: jest.fn().mockResolvedValue(null), find: jest.fn().mockResolvedValue([]) } },
        { provide: JwtService, useValue: { sign: jest.fn().mockReturnValue('test-token') } }
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('handles a missing record', async () => {
    await expect(service.validateUser('missing@example.test', 'invalid')).resolves.toBeNull();
  });
});
