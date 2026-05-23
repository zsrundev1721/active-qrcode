import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class DelqrcodeDto {
    //活码id
    @ApiProperty({ description: '活码ID' })
    @IsString()
    id: string

}


export class SelqrcodeDto {
    //活码id
    @ApiProperty({ description: '活码ID' })
    @IsString()
    codename: string

}