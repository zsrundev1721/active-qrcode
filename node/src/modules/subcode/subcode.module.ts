import { Module } from '@nestjs/common';
import { SubcodeController } from './subcode.controller';
import { MulterModule } from '@nestjs/platform-express';

@Module({
  imports: [
    MulterModule.register({
      dest: "public/uploads"
    })
  ],
  controllers: [SubcodeController]
})
export class SubcodeModule { }
 