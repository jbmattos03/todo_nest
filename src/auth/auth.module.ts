import { Module } from "@nestjs/common";
import AuthService from "./auth.service";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import JwtStrategy from "./jwt-strategy";

@Module({
    imports: [
        // --- JWT ---
        PassportModule.register({ defaultStrategy: "jwt" }),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                secret: configService.get("app.jwtSecret"),
                signOptions: { expiresIn: "1h" },
            }),
        }),
    ],
    providers: [AuthService, JwtStrategy],
    exports: [AuthService]
})
export class AuthModule {};
