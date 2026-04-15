import { Test, TestingModule } from '@nestjs/testing';
import { CommentController } from './comment.controller';
import { beforeEach, describe, it } from 'node:test';

describe('CommentController', () => {
  let controller: CommentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommentController],
    }).compile();

    controller = module.get<CommentController>(CommentController);
  });

  it('should be defined', () => {
    exports(controller).toBeDefined();
  });
});