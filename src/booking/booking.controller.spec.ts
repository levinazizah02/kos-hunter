import { Test, TestingModule } from '@nestjs/testing';
import { BookingController } from './booking.controller';
import { beforeEach, describe, it } from 'node:test';

describe('BookingController', () => {
  let controller: BookingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingController],
    }).compile();

    controller = module.get<BookingController>(BookingController);
  });

  it('should be defined', () => {
    exports(controller).toBeDefined();
  });
});