import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class GetqrCodeOne {

    //子码名称
    @IsString()
    @ApiProperty({ description: '子码名称' })
    name: string

}

export class GetSpot {
    //活码id
    @IsString()
    @ApiProperty({ description: '活码id' })
    id: string

}