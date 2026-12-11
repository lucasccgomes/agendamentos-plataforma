import { Test, TestingModule } from '@nestjs/testing';
import { AppointmentService } from './appointment.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Appointment } from './entities/appointment.entity';
import { User } from '../user/entities/user.entity';
import { Schedule } from '../schedule/entities/schedule.entity';

describe('AppointmentService', () => {
  let service: AppointmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppointmentService,
        { provide: getRepositoryToken(Appointment), useValue: { findOneBy: jest.fn().mockResolvedValue(null), findOne: jest.fn().mockResolvedValue(null), find: jest.fn().mockResolvedValue([]) } },
        { provide: getRepositoryToken(User), useValue: { findOneBy: jest.fn().mockResolvedValue(null), findOne: jest.fn().mockResolvedValue(null), find: jest.fn().mockResolvedValue([]) } },
        { provide: getRepositoryToken(Schedule), useValue: { findOneBy: jest.fn().mockResolvedValue(null), findOne: jest.fn().mockResolvedValue(null), find: jest.fn().mockResolvedValue([]) } }
      ],
    }).compile();

    service = module.get<AppointmentService>(AppointmentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('handles a missing record', async () => {
    await expect(service.findOne(999)).rejects.toThrow('Agendamento não encontrado');
  });
});
