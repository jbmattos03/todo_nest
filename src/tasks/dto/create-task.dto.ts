import { IsOptional, IsString } from "class-validator";

class CreateTaskDto {
    @IsString()
    name: string;

    @IsString()
    @IsOptional()
    description?: string | undefined;
}
export default CreateTaskDto;