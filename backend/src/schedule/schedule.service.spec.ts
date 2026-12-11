import { Test, TestingModule } from '@nestjs/testing';
import { ScheduleService } from './schedule.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Schedule } from './entities/schedule.entity';
import { User } from '../user/entities/user.entity';

describe('ScheduleService', () => {
  let service: ScheduleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScheduleService,
        { provide: getRepositoryToken(Schedule), useValue: { findOneBy: jest.fn().mockResolvedValue(null), findOne: jest.fn().mockResolvedValue(null), find: jest.fn().mockResolvedValue([]) } },
        { provide: getRepositoryToken(User), useValue: { findOneBy: jest.fn().mockResolvedValue(null), findOne: jest.fn().mockResolvedValue(null), find: jest.fn().mockResolvedValue([]) } }
      ],
    }).compile();

    service = module.get<ScheduleService>(ScheduleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('handles a missing record', async () => {
    await expect(service.findOne(999)).rejects.toThrow('Horário não encontrado');
  });
});
