import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
class AuthService {
    constructor(
        private readonly jwtService: JwtService,
    ) {}

    async login(user: { id: number, email: string }) {
        const payload = { sub: user.id, email: user.email };
        return { access_token: this.jwtService.sign(payload) };
    }
}
export default AuthService;