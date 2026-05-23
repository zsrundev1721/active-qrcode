import { prop } from "@typegoose/typegoose"
import { ApiProperty } from "@nestjs/swagger"

export class Domains {

    //域名
    @ApiProperty({ description: '域名' })
    @prop()
    public domain: string

    //时间搓
    @ApiProperty({ description: '当前时间搓' })
    @prop()
    public time: number

}


