import { DomainController } from './domain.controller';
import { Module } from '@nestjs/common';

@Module({
    imports: [],
    controllers: [
        DomainController,],
    providers: [],
})
export class DomainModule { }
