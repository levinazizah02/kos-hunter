import { Test, TestingModule } from '@nestjs/testing';
import { KosController } from './kos.controller';
import { beforeEach, describe, it } from 'node:test';

describe('KosController', () => {
  let controller: KosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KosController],
    }).compile();

    controller = module.get<KosController>(KosController);
  });

  it('should be defined', () => {
    exports(controller).toBeDefined();
  });
});