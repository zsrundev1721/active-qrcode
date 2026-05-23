import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class SetSubcode {

    //子码ID
    @IsString()
    @ApiProperty({ description: '子码ID' })
    public id: string

    //子码名称
    @ApiProperty({ description: "子码名称" })
    public originalname: string

    //子码状态
    @ApiProperty({ description: "子码状态" })
    public status: boolean


}