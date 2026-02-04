import { IsEmail, IsOptional, IsString } from "class-validator";

class UpdateUserDto {
    @IsString()
    @IsOptional()
    name?: string | undefined;

    @IsEmail()
    @IsOptional()
    email?: string | undefined;
}
export default UpdateUserDto;