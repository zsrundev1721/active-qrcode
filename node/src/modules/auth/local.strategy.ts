import { Strategy, IStrategyOptions } from "passport-local"
import { PassportStrategy } from '@nestjs/passport';
import { InjectModel } from "nestjs-typegoose";
import { User } from "@libs/db/models/user.models";
import { BadGatewayException } from "@nestjs/common";
import { compareSync } from "bcryptjs"
import { ModelType } from "@typegoose/typegoose/lib/types";

export class LocalStrategy extends PassportStrategy(Strategy, "local") {
    constructor(@InjectModel(User) private userModel: ModelType<User>) {
        super({
            usernameField: "username",
            passwordField: "password"
        } as IStrategyOptions)
    }

    async validate(username: string, password: string) {
        const user = await this.userModel.findOne({ username }).select("+password")
        if (!user) {
            throw new BadGatewayException("用户名不正确")
        }
        if (!compareSync(password, user.password)) {
            throw new BadGatewayException("密码不正确")
        }
        return user
    }

}