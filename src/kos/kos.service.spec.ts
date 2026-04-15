import { Test, TestingModule } from '@nestjs/testing';
import { KosService } from './kos.service';
import { beforeEach, describe, it } from 'node:test';

describe('KosService', () => {
  let service: KosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [KosService],
    }).compile();

    service = module.get<KosService>(KosService);
  });

  it('should be defined', () => {
    exports(service).toBeDefined();
  });
});