import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class Getqrcode {


    //当前页
    @IsNumber()
    @ApiProperty({ description: '当前页', example: 1 })
    page: number

}