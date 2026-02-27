import { Test, TestingModule } from '@nestjs/testing';
import { AunthController } from './aunth.controller';
import { AunthService } from './aunth.service';

describe('AunthController', () => {
  let controller: AunthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AunthController],
      providers: [AunthService],
    }).compile();

    controller = module.get<AunthController>(AunthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
