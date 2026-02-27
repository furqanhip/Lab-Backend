import { Test, TestingModule } from '@nestjs/testing';
import { AunthService } from './aunth.service';

describe('AunthService', () => {
  let service: AunthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AunthService],
    }).compile();

    service = module.get<AunthService>(AunthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
