import { IsEmail, IsString, MinLength } from "class-validator";

class LoginUserDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    password: string;
}
export default LoginUserDto;