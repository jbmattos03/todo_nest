import { Controller, Get, Post, Body, Query, Put, UseGuards, Delete, HttpCode } from "@nestjs/common";
import UserService from "./user.service";
import RegisterUserDto from "./dto/register-user.dto";
import LoginUserDto from "./dto/login-user.dto";
import AuthService from "src/auth/auth.service";
import UpdateUserDto from "./dto/update-user.dto";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { GetUser } from "src/auth/decorators/get-user.decorator";


@Controller("users")
class UserController {
    constructor(
        private readonly userService: UserService,
        private readonly authService: AuthService,
    ) {}

    @Post("register")
    async register(@Body() dto: RegisterUserDto) {
        const user = await this.userService.register(dto.name, dto.email, dto.password);
        
        const { password, ...userObj } = user; // Remove password from user object
        return userObj;
    }

    @Post("login")
    @HttpCode(200)
    async login(@Body() dto: LoginUserDto) {
        const user = await this.userService.validate(dto.email, dto.password);
        return this.authService.login({ id: user.id, email: user.email});
    }

    @Put()
    @UseGuards(JwtAuthGuard)
    @HttpCode(200)
    async update(@GetUser("id") userId: number, @Body() dto: UpdateUserDto) {
        const user = await this.userService.update(userId, dto.name, dto.email);

        const { password, ...userObj } = user!; // Service never returns null; it throws an error when something goes wrong
        return userObj;
    }

    @Delete()
    @UseGuards(JwtAuthGuard)
    @HttpCode(204)
    async delete(@GetUser("id") userId: number) {
        await this.userService.delete(userId);
    }

    @Get(":id")
    @UseGuards(JwtAuthGuard)
    async getUser(@GetUser("id") userId: number) {
        const user = await this.userService.findByPk(userId);

        const { password, ...userObj } = user!;
        return userObj;
    }
}
export default UserController;