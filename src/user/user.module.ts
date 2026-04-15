import { Module } from '@nestjs/common'
import { UserController } from './user.controller'
import { UserService } from './user.service'
import { PrismaModule } from '../prisma/prisma.module' // ⬅️ TAMBAH INI

@Module({
  imports: [PrismaModule], // ⬅️ INI YANG KURANG
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}