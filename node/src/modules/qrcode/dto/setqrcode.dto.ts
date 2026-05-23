import { ApiProperty } from '@nestjs/swagger';
import { AddQrcodeDto } from './addqrcode.dto';
import { IsString } from 'class-validator';

export class Setqrcode extends AddQrcodeDto {

    constructor() { super() }
    //活码id
    @IsString()
    @ApiProperty({ description: '活码ID' })
    id: string

}